// Prepare a single reviewable App change from the released SDK, Producer and Studio family.
// Execute from the App root. No checkout, push, merge, publication or deployment here.
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { appendFileSync, copyFileSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';

const contract = 'resources/studio-contract';
const upstream = 'vendor/kumwe/producer/' + contract;
const read = path => readFileSync(path, 'utf8');
const json = path => JSON.parse(read(path));
const edit = (path, transform) => writeFileSync(path, transform(read(path)));
const digest = file => createHash('sha256').update(readFileSync(file)).digest('hex');
const run = (program, ...args) => execFileSync(program, args, { stdio: 'inherit' });
const remote = url => JSON.parse(execFileSync('curl', ['-fsSL', '--retry', '3', '--proto', '=https', '--max-time', '90', url],
  { maxBuffer: 8388608 }));

export function selectPair(current, sdk, producer) {
  const sdkVersion = sdk.version.slice(1);
  const producerVersion = producer.version.slice(1);
  assert.match(sdk.version, /^v0\.4\.\d+$/);
  assert.match(producer.version, /^v0\.\d+\.\d+$/);
  if (sdk.require['kumwe/producer'] !== producerVersion) return null;
  if (sdkVersion.localeCompare(current['kumwe/extension-sdk'], 'en', { numeric: true }) <= 0) return null;
  if (producerVersion.localeCompare(current['kumwe/producer'], 'en', { numeric: true }) <= 0) return null;
  return { 'kumwe/producer': producerVersion, 'kumwe/extension-sdk': sdkVersion };
}

function verifyTag(pkg) {
  const api = 'https://api.github.com/repos/' + pkg.name;
  const release = remote(api + '/releases/tags/' + pkg.version);
  assert(!release.draft && !release.prerelease && release.tag_name === pkg.version);
  const commit = remote(api + '/commits/' + pkg.version).sha;
  assert.match(commit, /^[0-9a-f]{40}$/);
  assert.equal(pkg.source.url, 'https://github.com/' + pkg.name + '.git');
  assert.equal(pkg.source.reference, commit);
  assert.equal(pkg.dist.reference, commit);
}

export function buildPin(app, producer) {
  assert.equal(producer.release_readiness.status, 'ready');
  const version = producer.release_record.release;
  assert.match(version, /^0\.1\.0-beta\.\d+$/);
  assert(version.localeCompare(app.release_record.release, 'en', { numeric: true }) > 0);
  const pinned = {};
  assert.equal(producer.package_provenance.length, 8);
  for (const { name, version: selected, tarball, sha256, integrity } of producer.package_provenance) {
    assert.equal(selected, version);
    assert(Object.hasOwn(app.pinned, name));
    assert.equal(tarball, app.registry + '/' + name + '/-/' + name.split('/')[1] + '-' + version + '.tgz');
    assert.match(sha256, /^[0-9a-f]{64}$/);
    assert.match(integrity, /^sha512-[a-zA-Z0-9+/]{86}==$/);
    pinned[name] = { version, tarball, npm_tarball_sha256: sha256, integrity };
  }
  assert.deepEqual(Object.keys(pinned).sort(), Object.keys(app.pinned).sort());
  return { ...app, release_record: producer.release_record, pinned };
}

function qualify(version) {
  const browser = json(upstream + '/browser/studio-assets.json').assets.find(asset => asset.role === 'browser-module');
  assert.match(browser.integrity, /^sha256-[a-zA-Z0-9+/]{43}=$/);
  const coordinates = [version, ...['studio-release', 'PIN', 'core-catalog'].map(file => digest(contract + '/' + file + '.json')),
    browser.integrity];
  edit('src/Kernel/ContainerFactory.php', text => {
    const pattern = /return new StudioContextualAuthoringQualification\(\n(?: +'.*',\n){5} +\);/g;
    assert.equal(text.match(pattern)?.length, 1, 'Review the changed host qualification format');
    return text.replace(pattern, 'return new StudioContextualAuthoringQualification(\n' +
      coordinates.map(value => "            '" + value + "',\n").join('') + '        );');
  });
}

// Propose the exact new stock build for review, retaining only the previous approved stock lock.
// A locally modified deployment still cannot inherit an old lock based on its release label.
export function rotateTheme(text, next, previousBeta) {
  assert.match(next, /^[0-9a-f]{64}$/);
  const previous = text.match(/REVIEWED_REVISION = '([0-9a-f]{64})'/)[1];
  if (previous === next) return text;
  const history = 'private const array HOSTED_REVISIONS = [';
  assert(text.includes(history));
  return text.replace(previous, next).replace(history, history + "\n        '" + previous + "', // Studio " + previousBeta);
}

export function messagesChanged(before, after) {
  const normalize = source => source.replaceAll(/Exact @kumwe\/studio 0\.1\.0-beta\.\d+ authoring message/g, 'Studio message');
  return normalize(before) !== normalize(after);
}

function compileCatalogues(version, translations) {
  const result = spawnSync('php', ['tools/compile-catalogues.php'], { encoding: 'utf8' });
  if (result.error) throw result.error;
  process.stdout.write(result.stdout);
  process.stderr.write(result.stderr);
  const incomplete = result.status === 1 && result.stderr.includes('The Version 2 language set is incomplete:');
  const drafting = process.argv.includes('--prepare-pr') && translations;
  if (result.status !== 0 && !(incomplete && drafting)) {
    throw new Error('Update the XLIFF catalogues, then run composer translation:compile and composer translation:check.');
  }
  if (drafting) {
    console.warn('::warning::Studio messages changed. The draft requires translation review before merge.');
  }
  if (process.env.GITHUB_OUTPUT) {
    appendFileSync(process.env.GITHUB_OUTPUT, 'version=' + version + '\ntranslations=' + drafting + '\n');
  }
}

function prepare(current, pair, sdk, producer) {
  for (const pkg of [sdk, producer]) {
    verifyTag(pkg);
    const key = '"' + pkg.name + '": "';
    edit('composer.json', text => text.replace(key + current[pkg.name] + '"', key + pair[pkg.name] + '"'));
  }
  run('composer', 'update', ...Object.keys(pair), '--no-interaction', '--prefer-dist', '--no-scripts', '--no-plugins');
  const lock = json('composer.lock').packages;
  for (const pkg of [sdk, producer]) {
    const installed = lock.find(record => record.name === pkg.name);
    assert.equal(installed.source.reference, pkg.source.reference);
    assert.equal(installed.dist.reference, pkg.dist.reference);
  }

  const pinPath = contract + '/PIN.json';
  const app = json(pinPath);
  const pin = buildPin(app, json(upstream + '/PIN.json'));
  const previous = app.release_record.release;
  const version = pin.release_record.release;
  const oldBeta = previous.split('-')[1];
  const beta = version.split('-')[1];
  assert.equal(pin.release_record.sha256, digest(upstream + '/studio-release.json'));
  copyFileSync(upstream + '/studio-release.json', contract + '/studio-release.json');
  writeFileSync(pinPath, JSON.stringify(pin, null, 4) + '\n');
  edit('package.json', text => text.replaceAll(previous, version));
  run('npm', 'install', '--package-lock-only', '--no-audit', '--ignore-scripts');
  run('php', 'tools/verify-studio-dependencies.php');
  run('npm', 'ci', '--no-audit', '--ignore-scripts');
  run('node', 'tools/generate-studio-core-catalog.mjs');
  const english = 'resources/localization/messages/en-GB.xlf';
  const before = read(english);
  run('node', 'tools/sync-studio-localization.mjs');
  const translations = messagesChanged(before, read(english));
  for (const file of readdirSync('resources/localization/messages').filter(name => name.endsWith('.xlf'))) {
    edit('resources/localization/messages/' + file, text =>
      text.replaceAll('Exact @kumwe/studio ' + previous + ' authoring message', 'Exact @kumwe/studio ' + version + ' authoring message'));
  }
  qualify(version);
  run('npm', 'run', 'build');
  const theme = execFileSync('php', ['-r', String.raw`
    require "vendor/autoload.php";
    echo Kumwe\App\Studio\Application\Composition\StudioBuiltInThemeRelease::fromDeployment(
        getcwd(), "", new Kumwe\App\Extension\Runtime\RuntimeArtifactDigester()
    )->revision;
  `], { encoding: 'utf8' });
  edit('src/Studio/Application/Composition/StudioBuiltInThemeRelease.php', text => rotateTheme(text, theme, oldBeta));
  for (const file of ['docs/roadmap/studio-integration.md', 'docs/studio-composition-authoring.md',
    'docs/roadmap/STATUS.md', 'CHANGELOG.md']) {
    edit(file, text => {
      const end = file === 'CHANGELOG.md' ? text.indexOf('\n## [', text.indexOf('## [Unreleased]') + 1) : -1;
      const offset = end < 0 ? text.length : end;
      return text.slice(0, offset).replaceAll(previous, version).replaceAll('Studio ' + oldBeta, 'Studio ' + beta)
        .replaceAll(current['kumwe/producer'], pair['kumwe/producer'])
        .replaceAll(current['kumwe/extension-sdk'], pair['kumwe/extension-sdk']) + text.slice(offset);
    });
  }
  run('php', 'tools/generate-capability-index.php', '--write');
  run('npm', 'run', 'check:studio-release');
  run('php', 'tools/verify-studio-corpus.php');
  compileCatalogues(version, translations);
}

if (import.meta.main) {
  const current = json('composer.json').require;
  const latest = name => {
    const pkg = remote('https://repo.packagist.org/p2/' + name + '.json').packages[name][0];
    assert.equal(pkg.name, name);
    return pkg;
  };
  const sdk = latest('kumwe/extension-sdk');
  const producer = latest('kumwe/producer');
  const pair = selectPair(current, sdk, producer);
  if (process.argv.includes('--check-available')) {
    if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, 'available=' + Boolean(pair) + '\n');
    console.log(pair ? 'A coordinated package update is available.' : 'No newer matching published SDK and Producer pair.');
  } else if (pair) prepare(current, pair, sdk, producer);
  else console.log('No newer matching published SDK and Producer pair.');
}
