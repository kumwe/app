<?php

declare(strict_types=1);

use Doctrine\DBAL\Connection;
use Kumwe\App\Content\Application\ContentModelService;
use Kumwe\App\Content\Application\ContentService;
use Kumwe\App\Infrastructure\Persistence\TableNames;
use Kumwe\App\Kernel\Configuration\ApplicationConfiguration;
use Kumwe\App\Shared\Infrastructure\Configuration\Environment;
use Kumwe\App\Studio\Application\Authoring\ContentStudioAuthoringCatalog;
use Kumwe\App\Studio\Application\Composition\StudioContentCompositionService;
use Kumwe\App\Studio\Application\Host\StudioArtifactRepository;
use Kumwe\App\Tests\Support\BrowserStudioFixture;
use Kumwe\App\Tests\Support\TestKernelFactory;
use Kumwe\Producer\Canonical\CanonicalJson;

// Run the same external driver against each checkout's own application, dependencies and fixtures.
$mode = $argv[1] ?? '';
if (
    getenv('APP_ENV') !== 'testing' || getenv('DB_NAME') !== 'kumwe_upgrade_test'
    || !in_array($mode, ['install', 'seed', 'verify'], true)
) {
    throw new RuntimeException('Use the isolated upgrade database with install, seed or verify.');
}
require './vendor/autoload.php';

$container = TestKernelFactory::create(Environment::fromGlobals());
$context = TestKernelFactory::administratorContext($container);
$configuration = $container->get(ApplicationConfiguration::class);
if (!$configuration instanceof ApplicationConfiguration || $configuration->release !== getenv('KUMWE_RELEASE')) {
    throw new RuntimeException('The running application did not adopt the requested release identity.');
}
if ($mode === 'install') {
    echo BrowserStudioFixture::install($container, $context);
    exit;
}

$catalog = $container->get(ContentStudioAuthoringCatalog::class);
$models = $container->get(ContentModelService::class);
$content = $container->get(ContentService::class);
$compositions = $container->get(StudioContentCompositionService::class);
$artifacts = $container->get(StudioArtifactRepository::class);
$database = $container->get(Connection::class);
$tables = $container->get(TableNames::class);
if (
    !$catalog instanceof ContentStudioAuthoringCatalog || !$models instanceof ContentModelService
    || !$content instanceof ContentService || !$compositions instanceof StudioContentCompositionService
    || !$artifacts instanceof StudioArtifactRepository || !$database instanceof Connection
    || !$tables instanceof TableNames
) {
    throw new RuntimeException('The Studio upgrade services are unavailable.');
}

$blocks = array_column($catalog->blockLocks(), null, 'type');
$grids = [];
foreach (['kumwe.contract-manifest-six/grid', 'kumwe.contract-manifest-seven/grid'] as $grid) {
    $grids[] = $blocks[$grid] ?? throw new RuntimeException('Missing signed Studio contribution ' . $grid);
}

$type = $models->contentType($context, 'studio-product');
$entryId = '0191574f-f0b8-7bf3-a9aa-91c6b8244d77';
if ($mode === 'seed') {
    $compositions->provision($context, $type->id, $type->version, StudioContentCompositionService::RENDERERS);
    $content->create(
        $context,
        'Before editing',
        'upgrade-product',
        ['summary' => 'Original summary'],
        contentTypeIdentifier: $type->id,
        entryId: $entryId,
    );
    $content->update($context, $entryId, 1, 'After editing', 'upgrade-product', ['summary' => 'Revised summary']);
}

$record = $content->get($context, $entryId);
$composition = $compositions->find($context, $record->contentTypeId, $record->contentTypeVersion)
    ?? throw new RuntimeException('The Studio binding is missing.');
$head = $composition->blueprint;
$immutable = $artifacts->revision($context->site()->identifier(), $head->id, $head->version, $head->revision);
$history = $database->fetchAllAssociative(sprintf(
    'SELECT id, revision_number, snapshot, checksum FROM %s WHERE content_entry_id = ? ORDER BY revision_number',
    $tables->quoted('content_revisions'),
), [$entryId]);
if (
    $record->contentTypeId !== $type->id || $record->entry->version() !== 2
    || $record->entry->data() !== ['summary' => 'Revised summary'] || count($history) !== 2
    || $immutable === null || $immutable->canonicalDocument !== $head->canonicalDocument
    || $immutable->canonicalDependencies !== $head->canonicalDependencies
) {
    throw new RuntimeException('The Studio entry, revision trail or immutable Blueprint is incomplete.');
}

// Build the expected bytes on RC1 only. The candidate must supply them directly from storage,
// including both sets of layout locks. Never call the migration to compute its own expectation.
$documentBytes = $head->canonicalDocument;
$dependencyBytes = $head->canonicalDependencies;
if ($mode === 'seed') {
    $document = $head->document();
    $dependencies = $head->dependencies();
    foreach (['type' => $document->dependencyLock->blocks, 'id' => $dependencies] as $key => $references) {
        foreach (['section', 'stack', 'grid', 'columns'] as $layout) {
            $matches = array_filter(
                $references,
                static fn (stdClass $ref): bool => $ref->{$key} === 'studio.core/' . $layout,
            );
            $reference = reset($matches);
            if (
                count($matches) !== 1 || $reference->version !== '1.0.0'
                || $reference->revision !== 'layout-' . $layout . '-h3214719410e0f7ed'
            ) {
                throw new RuntimeException('Unexpected RC1 layout reference for ' . $layout);
            }
            $reference->revision = 'layout-' . $layout . '-h5a72b2ae4096e349';
        }
    }
    $documentBytes = CanonicalJson::stringify($document);
    $dependencyBytes = CanonicalJson::stringify($dependencies);
}

echo hash('sha256', json_encode([
    $grids,
    $type->id,
    $record->entry->title(),
    $record->entry->data(),
    $history,
    $composition->binding->revision,
    $head->revision,
    $documentBytes,
    $dependencyBytes,
], JSON_THROW_ON_ERROR)) . "\n";
