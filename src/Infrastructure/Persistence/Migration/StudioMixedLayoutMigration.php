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
 * Admit Studio production content alongside App fields in previously hosted layouts.
 *
 * Only the previous App layout family changes. Native website layouts, signed extensions,
 * authored trees, item bindings and Blueprint revision identities keep their original values.
 *
 * @since  2.0.0
 */
final readonly class StudioMixedLayoutMigration implements RepeatableMigration
{
    /**
     * Stable identity following the first hosted layout migration.
     *
     * @var    string
     * @since  2.0.0
     */
    public const string ID = '20261221120000_studio_mixed_layout';

    /**
     * Frozen digests of the field-only and mixed Studio layout definitions, respectively.
     *
     * @var    array<string, array{string, string}>
     * @since  2.0.0
     */
    private const array DIGESTS = [
        'studio.core/section' => [
            'sha256-FtPVw0mC9U0x4bFtUQAKZMKktqc/jX2/E0Z3y2fOf/8=',
            'sha256-bjCveEH/tEtRnG06Tj8PU7FbJri4Ae64oJ/68AVNYcM=',
        ],
        'studio.core/stack' => [
            'sha256-amUu5kv2fFhkYsBY9kAJU1jPf2m96f4xhBem/M5kOac=',
            'sha256-KYTwDH1V5ANa7ywlzx4MbDKKlCpeayG8ZxVqsiksNWc=',
        ],
        'studio.core/grid' => [
            'sha256-0bBwiTqN4FrubeL57Xj2mcOF/JG3lBTkEaty3dCa1Is=',
            'sha256-IlseYKcBV6j19OLmhS3cXaM9yavQ3tWoZ/ZNUdrK7WM=',
        ],
        'studio.core/columns' => [
            'sha256-bMbWWnBHQohphN0/nEmXTt3WaLKiBCj7PwENAT4ZcAY=',
            'sha256-neKunkDkm2OKEHuCJATfgn5rO1I+d/jKxCSFd6nWpyc=',
        ],
    ];

    /**
     * Bind the installation's table prefix.
     *
     * @param  TableNames  $tables  Physical table names.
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
     * Pin the mapping to these exact migration bytes.
     *
     * @return  string  SHA-256 checksum.
     *
     * @throws  RuntimeException  When the file digest is unavailable.
     *
     * @since   2.0.0
     */
    public function checksum(): string
    {
        $checksum = hash_file('sha256', __FILE__);
        if (!is_string($checksum)) {
            throw new RuntimeException('The Studio mixed layout migration checksum is unavailable.');
        }

        return hash('sha256', self::ID . ':' . $checksum);
    }

    /**
     * Upgrade heads and history. An interrupted migration skips rows already migrated.
     *
     * @param   Connection  $database  Installation database.
     *
     * @return  void
     *
     * @throws  RuntimeException  When a stored Blueprint is malformed or modified during the migration.
     * @throws  \Doctrine\DBAL\Exception  When reading or updating a row fails.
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
            ), ['blueprint', '%"layout-%-h3214719410e0f7ed"%']);
            foreach ($rows as $row) {
                $column = static fn (string $name): string => is_string($row[$name] ?? null)
                    ? $row[$name]
                    : throw new RuntimeException('A stored Studio Blueprint column is malformed.');
                $changes = self::upgrade(new StoredStudioArtifact(
                    $column('site_identifier'),
                    $column('artifact_id'),
                    $column('artifact_version'),
                    'blueprint',
                    $column('revision'),
                    $column('status'),
                    $column('canonical_document'),
                    $column('canonical_dependencies'),
                ));
                // Match the bytes we read as well as the key to avoid overwriting a concurrent save.
                if ($changes !== [] && (int) $database->update($table, $changes, $row) !== 1) {
                    throw new RuntimeException('A stored Studio Blueprint changed during the mixed layout upgrade.');
                }
            }
        }
    }

    /**
     * Rewrite known block references in both columns, retaining optional integrity and canonical order.
     *
     * @param   StoredStudioArtifact  $stored  One existing Blueprint head or revision.
     *
     * @return  array<string, string>  Updated columns, empty when the row needs no changes.
     *
     * @throws  RuntimeException  When the stored dependency lock is malformed.
     *
     * @since   2.0.0
     */
    private static function upgrade(StoredStudioArtifact $stored): array
    {
        $document = $stored->document();
        $lock = $document->dependencyLock ?? null;
        $blocks = $lock instanceof stdClass ? $lock->blocks ?? null : null;
        if (!is_array($blocks)) {
            throw new RuntimeException('A stored Studio Blueprint has no block lock.');
        }
        $replacements = [];
        foreach ($blocks as $block) {
            $type = $block instanceof stdClass ? $block->type ?? null : null;
            if (
                !$block instanceof stdClass || !is_string($type) || !isset(self::DIGESTS[$type])
                || ($block->version ?? null) !== '1.0.0'
            ) {
                continue;
            }
            $prefix = 'layout-' . substr($type, strlen('studio.core/')) . '-';
            if (
                ($block->revision ?? null) !== $prefix . 'h3214719410e0f7ed'
                || (property_exists($block, 'integrity') && $block->integrity !== self::DIGESTS[$type][0])
            ) {
                continue;
            }
            $reference = (object) ['id' => $type, 'version' => '1.0.0', 'revision' => $block->revision];
            if (property_exists($block, 'integrity')) {
                $reference->integrity = $block->integrity;
            }
            $previous = CanonicalJson::stringify($reference);
            $block->revision = $reference->revision = $prefix . 'h5a72b2ae4096e349';
            if (property_exists($block, 'integrity')) {
                $block->integrity = $reference->integrity = self::DIGESTS[$type][1];
            }
            $replacements[$previous] = $reference;
        }
        if ($replacements === []) {
            return [];
        }
        $dependencies = [];
        foreach ($stored->dependencies() as $reference) {
            $key = CanonicalJson::stringify($reference);
            $next = $replacements[$key] ?? $reference;
            $dependencies[CanonicalJson::stringify($next)] = $next;
            unset($replacements[$key]);
        }
        if ($replacements !== []) {
            throw new RuntimeException('A stored Studio Blueprint has inconsistent layout dependencies.');
        }
        ksort($dependencies, SORT_STRING);

        return [
            'canonical_document' => CanonicalJson::stringify($document),
            'canonical_dependencies' => CanonicalJson::stringify(array_values($dependencies)),
        ];
    }
}
