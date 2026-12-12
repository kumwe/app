<?php

declare(strict_types=1);

namespace Kumwe\App\Tests\Architecture;

use Kumwe\App\Tests\Unit\Governance\GovernanceFixture;
use Kumwe\App\Tools\Governance\CapabilityIndexBuilder;
use Kumwe\App\Tools\Governance\ComposerLock;
use Kumwe\App\Tools\Governance\GovernanceRecords;
use Kumwe\App\Tools\Governance\GovernanceViolation;
use PHPUnit\Framework\Attributes\CoversNothing;
use PHPUnit\Framework\TestCase;

/**
 * Keep the installed capability catalogue separate from immutable migration receipts.
 *
 * @since  2.0.0
 */
#[CoversNothing]
final class CapabilityIndexGateTest extends TestCase
{
    /**
     * Only the originally attested version can claim the migration's release evidence.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function testInstalledSuccessorCannotInheritAnOlderAttestation(): void
    {
        require_once dirname(__DIR__, 2) . '/tools/Governance/bootstrap.php';

        $root = GovernanceFixture::copy();
        try {
            $schema = GovernanceFixture::schemaDirectory();
            $migration = 'docs/architecture/migrations/';
            $receipt = 'evidence/KUMWE-MIG-2026-001/RELEASE-ATTESTATION.yaml';
            GovernanceFixture::replace($root, $migration . 'KUMWE-MIG-2026-001.yaml', '0.1.0', '0.0.9');
            $bytes = GovernanceFixture::read($root, $migration . $receipt);
            GovernanceFixture::write($root, $migration . $receipt, str_replace('0.1.0', '0.0.9', $bytes));
            $index = (new CapabilityIndexBuilder($root, $schema))->build();
            self::assertIsArray($index['packages']);
            $package = array_column($index['packages'], null, 'package')['kumwe/example-v2'];
            self::assertSame('v0.1.0', $package['installed_version']);
            self::assertFalse($package['release_gate_eligible']);

            $this->expectException(GovernanceViolation::class);
            $this->expectExceptionMessage('differs from the locked');
            GovernanceRecords::load($root, $schema, ComposerLock::read($root . '/composer.lock'));
        } finally {
            GovernanceFixture::remove($root);
        }
    }
}
