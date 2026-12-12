<?php

declare(strict_types=1);

namespace Kumwe\App\Infrastructure\Persistence\Migration;

use Doctrine\DBAL\Connection;
use Kumwe\App\Infrastructure\Persistence\TableNames;
use Kumwe\App\Studio\Domain\Artifact\StoredStudioArtifact;
use Kumwe\Producer\Canonical\CanonicalJson;
use RuntimeException;
use stdClass;

/**
 * Move the App's stored host layout locks onto the Studio ADR 0038 coordinates.
 *
 * The App already admitted the same nine field types and four layouts. Only the exact block references
 * move in stored Blueprint heads and history. Blueprint identities, authored nodes, item pins, recovery
 * envelopes and replay results stay untouched. Other owners, versions and unknown digests are never upgraded.
 *
 * @since  2.0.0
 */
final readonly class StudioLayoutBlockRevisionMigration implements RepeatableMigration
{
    /**
     * Stable migration identity following the item-composition tables.
     *
     * @var    string
     * @since  2.0.0
     */
    public const string ID = '20261212120000_studio_layout_block_revision';

    /**
     * Freeze the old App definitions' digests and the package-generated layout locks and digests at release.
     *
     * Later catalog changes must never retarget an already shipped migration. The migration test checks
     * these destinations against the exact first hosted layout definitions materialized from Studio.
     *
     * @var    array<string, array{from: string, to: string, previousIntegrity: string, nextIntegrity: string}>
     * @since  2.0.0
     */
    private const array LAYOUTS = [
        'studio.core/section' => [
            'from' => 'layout-section-r1',
            'to' => 'layout-section-h3214719410e0f7ed',
            'previousIntegrity' => 'sha256-1QtPg427+KmW0Vzdi8iomIxy6v1akI1tdc/JTFafkSY=',
            'nextIntegrity' => 'sha256-FtPVw0mC9U0x4bFtUQAKZMKktqc/jX2/E0Z3y2fOf/8=',
        ],
        'studio.core/stack' => [
            'from' => 'layout-stack-r1',
            'to' => 'layout-stack-h3214719410e0f7ed',
            'previousIntegrity' => 'sha256-IFqlR21UPuEWBMw+/7TIqLhLBBB1u4v7exAGjL9FOaA=',
            'nextIntegrity' => 'sha256-amUu5kv2fFhkYsBY9kAJU1jPf2m96f4xhBem/M5kOac=',
        ],
        'studio.core/grid' => [
            'from' => 'layout-grid-r1',
            'to' => 'layout-grid-h3214719410e0f7ed',
            'previousIntegrity' => 'sha256-wPO77svEmymKAx1VNjuOUHOSyRjdmW01K1rXZqSZuyQ=',
            'nextIntegrity' => 'sha256-0bBwiTqN4FrubeL57Xj2mcOF/JG3lBTkEaty3dCa1Is=',
        ],
        'studio.core/columns' => [
            'from' => 'layout-columns-r1',
            'to' => 'layout-columns-h3214719410e0f7ed',
            'previousIntegrity' => 'sha256-+XepvSqXyd92Q6ahWsfTdCkdk6FP0hOWTODVOhZIi6M=',
            'nextIntegrity' => 'sha256-bMbWWnBHQohphN0/nEmXTt3WaLKiBCj7PwENAT4ZcAY=',
        ],
    ];

    /**
     * Bind the installation's table prefix.
     *
     * @param  TableNames  $tables  Physical table-name compiler.
     *
     * @since  2.0.0
     */
    public function __construct(private TableNames $tables)
    {
    }

    /**
     * Return the migration ledger identity.
     *
     * @return  string  Stable ordered identity.
     *
     * @since   2.0.0
     */
    public function id(): string
    {
        return self::ID;
    }

    /**
     * Bind applied history to the frozen mappings and migration bytes.
     *
     * @return  string  SHA-256 migration checksum.
     *
     * @throws  RuntimeException  When the source digest is unavailable.
     *
     * @since   2.0.0
     */
    public function checksum(): string
    {
        $checksum = hash_file('sha256', __FILE__);
        if (!is_string($checksum)) {
            throw new RuntimeException('The Studio layout migration checksum is unavailable.');
        }

        return hash('sha256', self::ID . ':' . $checksum);
    }

    /**
     * Rewrite exact Blueprint dependency locks in immutable history and current heads.
     *
     * @param   Connection  $database  Installation database.
     *
     * @return  void
     *
     * @throws  RuntimeException  When a stored Blueprint is malformed or changes during the upgrade.
     * @throws  \Doctrine\DBAL\Exception  When a row cannot be read or updated.
     *
     * @since   2.0.0
     */
    public function up(Connection $database): void
    {
        foreach (['studio_artifact_revisions', 'studio_artifact_heads'] as $logical) {
            $table = $this->tables->quoted($logical);
            $rows = $database->iterateAssociative(sprintf(
                'SELECT site_identifier, artifact_id, artifact_version, revision, status,'
                . ' canonical_document, canonical_dependencies FROM %s'
                . ' WHERE artifact_kind = ? AND canonical_document LIKE ?',
                $table,
            ), ['blueprint', '%"layout-%-r1"%']);
            foreach ($rows as $row) {
                $this->rewrite($database, $table, $row);
            }
        }
    }

    /**
     * Update both columns in one statement, preserving canonical dependency order and all row identities.
     *
     * @param   Connection            $database  Installation database.
     * @param   string                $table     Quoted physical table name.
     * @param   array<string, mixed>  $row       Stored Blueprint.
     *
     * @return  void
     *
     * @throws  RuntimeException  When the stored bytes cannot be reconciled or the row changed concurrently.
     * @throws  \Doctrine\DBAL\Exception  When updating the row fails.
     *
     * @since   2.0.0
     */
    private function rewrite(Connection $database, string $table, array $row): void
    {
        $column = static fn (string $name): string => is_string($row[$name] ?? null)
            ? $row[$name]
            : throw new RuntimeException('A stored Studio Blueprint column is malformed.');
        $stored = new StoredStudioArtifact(
            $column('site_identifier'),
            $column('artifact_id'),
            $column('artifact_version'),
            'blueprint',
            $column('revision'),
            $column('status'),
            $column('canonical_document'),
            $column('canonical_dependencies'),
        );
        $document = $stored->document();
        $lock = $document->dependencyLock ?? null;
        $blocks = $lock instanceof stdClass ? ($lock->blocks ?? null) : null;
        if (!is_array($blocks)) {
            throw new RuntimeException('A stored Studio Blueprint has no block lock.');
        }
        $changed = false;
        foreach ($blocks as $block) {
            if ($block instanceof stdClass && self::move($block, 'type')) {
                $changed = true;
            }
        }
        if (!$changed) {
            return;
        }
        $dependencies = [];
        foreach ($stored->dependencies() as $reference) {
            self::move($reference, 'id');
            $dependencies[CanonicalJson::stringify($reference)] = $reference;
        }
        ksort($dependencies, SORT_STRING);
        $updated = $database->executeStatement(sprintf(
            'UPDATE %s SET canonical_document = ?, canonical_dependencies = ?'
            . ' WHERE site_identifier = ? AND artifact_id = ? AND artifact_version = ? AND revision = ?'
            . ' AND canonical_document = ? AND canonical_dependencies = ?',
            $table,
        ), [
            CanonicalJson::stringify($document),
            CanonicalJson::stringify(array_values($dependencies)),
            $stored->siteIdentifier,
            $stored->id,
            $stored->version,
            $stored->revision,
            $stored->canonicalDocument,
            $stored->canonicalDependencies,
        ]);
        if ((int) $updated !== 1) {
            throw new RuntimeException('A stored Studio Blueprint changed during the layout upgrade.');
        }
    }

    /**
     * Move an exact lock or dependency reference, retaining optional integrity without granting new trust.
     *
     * @param   stdClass  $reference  Block lock or dependency reference.
     * @param   string    $member     Identity member of that reference.
     *
     * @return  bool  Whether the reference moved.
     *
     * @since   2.0.0
     */
    private static function move(stdClass $reference, string $member): bool
    {
        $type = $reference->{$member} ?? null;
        $layout = is_string($type) ? self::LAYOUTS[$type] ?? null : null;
        if (
            $layout === null
            || ($reference->version ?? null) !== '1.0.0'
            || ($reference->revision ?? null) !== $layout['from']
        ) {
            return false;
        }
        if (property_exists($reference, 'integrity')) {
            if ($reference->integrity !== $layout['previousIntegrity']) {
                return false;
            }
            $reference->integrity = $layout['nextIntegrity'];
        }
        $reference->revision = $layout['to'];

        return true;
    }
}
