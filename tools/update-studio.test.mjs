import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { buildPin, messagesChanged, rotateTheme, selectPair } from './update-studio.mjs';

test('translation review distinguishes note-only repins from new or edited messages', () => {
  const source = '<note>Exact @kumwe/studio 0.1.0-beta.26 authoring message</note><source>Add row</source>';
  assert(!messagesChanged(source, source.replace('beta.26', 'beta.27')));
  assert(messagesChanged(source, source.replace('Add row', 'Add a row')));
  assert(messagesChanged(source, source + '<source>Add a column</source>'));
  assert(messagesChanged(source, ''));
});

test('wait for the SDK that accepts the published Producer and reject package downgrades', () => {
  const current = { 'kumwe/producer': '0.9.0', 'kumwe/extension-sdk': '0.4.9' };
  const sdk = { version: 'v0.4.10', require: { 'kumwe/producer': '0.10.0' } };
  const pair = selectPair(current, sdk, { version: 'v0.10.0' });
  assert.deepEqual(pair, { 'kumwe/producer': '0.10.0', 'kumwe/extension-sdk': '0.4.10' });
  assert.equal(selectPair(current, sdk, { version: 'v0.11.0' }), null);
  assert.equal(selectPair(pair, sdk, { version: 'v0.10.0' }), null);
  assert.throws(() => selectPair(current, sdk, { version: 'dev-main' }));
});

test('only a complete, published Studio family may replace an exact working pin', () => {
  const current = JSON.parse(readFileSync('resources/studio-contract/PIN.json'));
  const previous = structuredClone(current);
  previous.release_record.release = '0.1.0-beta.1';
  const producer = {
    release_record: current.release_record,
    release_readiness: { status: 'ready' },
    package_provenance: Object.entries(current.pinned).map(([name, entry]) => ({
      ...entry, name, sha256: entry.npm_tarball_sha256,
    })),
  };
  assert.deepEqual(buildPin(previous, producer), current);
  assert.throws(() => buildPin(current, producer));
  assert.throws(() => buildPin(previous, { ...producer, release_readiness: { status: 'blocked' } }));
  producer.package_provenance[0].version = '0.1.0-rc.1';
  assert.throws(() => buildPin(previous, producer));
  producer.package_provenance.shift();
  assert.throws(() => buildPin(previous, producer));
});

test('review the new stock theme while preserving prior stock revisions exactly once', () => {
  const old = 'a'.repeat(64);
  const next = 'b'.repeat(64);
  const history = 'c'.repeat(64);
  const source = "REVIEWED_REVISION = '" + old + "';\nprivate const array HOSTED_REVISIONS = [\n        '" + history + "',\n];";
  const result = rotateTheme(source, next, 'beta.26');
  assert.deepEqual(result.match(/[a-f0-9]{64}/g), [next, old, history]);
  assert.equal(rotateTheme(result, next, 'beta.26'), result);
  assert.throws(() => rotateTheme(source, 'invalid', 'beta.26'));
});
