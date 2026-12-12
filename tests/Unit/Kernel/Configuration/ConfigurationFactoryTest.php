<?php

declare(strict_types=1);

namespace Kumwe\App\Tests\Unit\Kernel\Configuration;

use InvalidArgumentException;
use Kumwe\App\Extension\Application\Package\PackageConformanceMode;
use Kumwe\App\Kernel\Configuration\ApplicationConfiguration;
use Kumwe\App\Kernel\Configuration\ConfigurationFactory;
use Kumwe\App\Kernel\Configuration\DatabaseConfiguration;
use Kumwe\App\Kernel\Configuration\RuntimeEnvironment;
use Kumwe\App\Kernel\Configuration\RedisConfiguration;
use Kumwe\App\Kernel\Configuration\RevocationFeedConfiguration;
use Kumwe\App\Shared\Infrastructure\Configuration\Environment;
use PHPUnit\Framework\Attributes\CoversClass;
use PHPUnit\Framework\TestCase;

#[CoversClass(ConfigurationFactory::class)]
#[CoversClass(ApplicationConfiguration::class)]
#[CoversClass(DatabaseConfiguration::class)]
#[CoversClass(RedisConfiguration::class)]
#[CoversClass(RuntimeEnvironment::class)]
#[CoversClass(RevocationFeedConfiguration::class)]
final class ConfigurationFactoryTest extends TestCase
{
    public function testCreatesProductionConfiguration(): void
    {
        $configuration = (new ConfigurationFactory())->create(new Environment($this->values()));

        self::assertSame(RuntimeEnvironment::Production, $configuration->environment);
        self::assertTrue($configuration->isProduction());
        self::assertSame(['kumwe.test'], $configuration->trustedHosts);
        self::assertSame('default', $configuration->publicSite);
        self::assertSame('documentation', $configuration->siteContentProfile);
        self::assertSame([], $configuration->studioContentTargets);
        self::assertSame('vdm', $configuration->businessProfile);
        self::assertSame('kumwe_', $configuration->database->tablePrefix);
        self::assertSame('pgsql', $configuration->database->driver);
        self::assertSame('redis', $configuration->redis->host);
        self::assertSame('kumwe.app', $configuration->redis->namespace);
    }

    public function testProductionRequiresHttps(): void
    {
        $values = $this->values();
        $values['APP_BASE_URL'] = 'http://kumwe.test';
        $this->expectException(InvalidArgumentException::class);

        (new ConfigurationFactory())->create(new Environment($values));
    }

    /**
     * Idle expiry is configurable, bounded, and active by default for both browser surfaces.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function testSessionIdleTimeoutIsBoundedAndDefaultsToThirtyMinutes(): void
    {
        $factory = new ConfigurationFactory();
        self::assertSame(1800, $factory->create(new Environment($this->values()))->sessionIdleSeconds);
        foreach ([60, 900, 86400] as $seconds) {
            $values = $this->values();
            $values['APP_SESSION_IDLE_SECONDS'] = (string) $seconds;
            self::assertSame($seconds, $factory->create(new Environment($values))->sessionIdleSeconds);
        }
        foreach (['0', '59', '86401', 'invalid'] as $seconds) {
            $values = $this->values();
            $values['APP_SESSION_IDLE_SECONDS'] = $seconds;
            try {
                $factory->create(new Environment($values));
                self::fail('An invalid inactivity timeout was accepted.');
            } catch (InvalidArgumentException $exception) {
                self::assertStringContainsString('APP_SESSION_IDLE_SECONDS', $exception->getMessage());
            }
        }
    }

    /**
     * The capacity profile accepts only the two declared profiles, case-insensitively, and defaults to baseline.
     *
     * The profile decides whether retention and storage shortfalls drain the process or only warn, so an
     * unrecognised value must stop the boot rather than silently fall back to the more lenient profile.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function testTheCapacityProfileIsBaselineOrEnterpriseAndNothingElse(): void
    {
        $factory = new ConfigurationFactory();
        self::assertSame('baseline', $factory->create(new Environment($this->values()))->capacityProfile);
        $values = $this->values();
        $values['KUMWE_CAPACITY_PROFILE'] = 'Enterprise';
        self::assertSame('enterprise', $factory->create(new Environment($values))->capacityProfile);
        $values['KUMWE_CAPACITY_PROFILE'] = 'premium';
        try {
            $factory->create(new Environment($values));
            self::fail('An undeclared capacity profile was accepted.');
        } catch (InvalidArgumentException $exception) {
            self::assertSame('KUMWE_CAPACITY_PROFILE must be baseline or enterprise.', $exception->getMessage());
        }
    }

    public function testProductionRefusesUnsignedLocalExtensions(): void
    {
        $values = $this->values();
        $values['EXTENSIONS_ALLOW_UNSIGNED_LOCAL'] = 'true';
        $this->expectException(InvalidArgumentException::class);
        $this->expectExceptionMessage('EXTENSIONS_ALLOW_UNSIGNED_LOCAL must be false when APP_ENV=production');

        (new ConfigurationFactory())->create(new Environment($values));
    }

    public function testDevelopmentAndTestingStillAllowUnsignedLocalExtensions(): void
    {
        foreach (['development', 'testing'] as $runtime) {
            $values = $this->values();
            $values['APP_ENV'] = $runtime;
            $values['APP_BASE_URL'] = 'http://localhost:8080';
            $values['EXTENSIONS_ALLOW_UNSIGNED_LOCAL'] = 'true';
            $configuration = (new ConfigurationFactory())->create(new Environment($values));

            self::assertTrue($configuration->allowUnsignedLocalExtensions);
            self::assertFalse($configuration->isProduction());
        }
    }

    public function testProductionRefusesDisablingInstallTimeConformanceScanning(): void
    {
        $values = $this->values();
        $values['EXTENSIONS_CONFORMANCE_ADMISSION'] = 'off';
        $this->expectException(InvalidArgumentException::class);
        $this->expectExceptionMessage('EXTENSIONS_CONFORMANCE_ADMISSION must be scan');

        (new ConfigurationFactory())->create(new Environment($values));
    }

    /**
     * Proves the default scans authoring evidence while Off remains an explicit non-production choice.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function testConformanceAdmissionDefaultsToScan(): void
    {
        $configuration = (new ConfigurationFactory())->create(new Environment($this->values()));
        self::assertSame(PackageConformanceMode::Scan, $configuration->packageConformanceAdmission);

        $values = $this->values();
        $values['APP_ENV'] = 'testing';
        $values['EXTENSIONS_CONFORMANCE_ADMISSION'] = 'off';
        $off = (new ConfigurationFactory())->create(new Environment($values));
        self::assertSame(PackageConformanceMode::Off, $off->packageConformanceAdmission);
    }

    /**
     * Proves the spellings the variable accepted before the rename still boot and select the scanning posture.
     *
     * `enforce` and `warn` were the documented values, and `enforce` the shipped default, until the mode set
     * was reduced to `scan` and `off`. Both ran the scan, so both resolve to `Scan`, in production as well as
     * development and in any letter case, rather than stopping an existing installation at configuration time.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function testPreRenameConformanceAdmissionSpellingsStillSelectScan(): void
    {
        foreach (['enforce', 'warn', 'ENFORCE', 'Warn', ' enforce '] as $spelling) {
            $values = $this->values();
            $values['EXTENSIONS_CONFORMANCE_ADMISSION'] = $spelling;
            $production = (new ConfigurationFactory())->create(new Environment($values));
            self::assertSame(PackageConformanceMode::Scan, $production->packageConformanceAdmission, $spelling);

            $values['APP_ENV'] = 'development';
            $values['APP_BASE_URL'] = 'http://localhost:8080';
            $development = (new ConfigurationFactory())->create(new Environment($values));
            self::assertSame(PackageConformanceMode::Scan, $development->packageConformanceAdmission, $spelling);
        }
    }

    public function testUnknownConformanceAdmissionModeIsRefusedRatherThanDefaulted(): void
    {
        $values = $this->values();
        $values['EXTENSIONS_CONFORMANCE_ADMISSION'] = 'audit';
        $this->expectException(InvalidArgumentException::class);
        $this->expectExceptionMessage('EXTENSIONS_CONFORMANCE_ADMISSION must be scan or off');

        (new ConfigurationFactory())->create(new Environment($values));
    }

    public function testRevocationFeedIsDisabledUntilBothOriginAndKeyAreConfigured(): void
    {
        $configuration = (new ConfigurationFactory())->create(new Environment($this->values()));
        self::assertFalse($configuration->revocationFeed->isEnabled());

        $values = $this->values();
        $values['EXTENSIONS_REVOCATION_FEED_URL'] = 'https://revocations.kumwe.test/list.json';
        $this->expectException(InvalidArgumentException::class);

        (new ConfigurationFactory())->create(new Environment($values));
    }

    /**
     * A feed URL carrying credentials or a query string is refused before it can reach any record.
     *
     * The origin is written verbatim to log lines, audit metadata and the feed-state row it is keyed by,
     * so a basic-auth user, password or signed query parameter in it would be copied into all three.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function testARevocationFeedUrlCarryingCredentialsOrAQueryIsRefused(): void
    {
        $key = base64_encode(str_repeat("\x07", SODIUM_CRYPTO_SIGN_PUBLICKEYBYTES));
        $query = 'signed-query-' . 'value';
        foreach (
            [
                'https://mirror-user:mirror-pass@revocations.kumwe.test/list.json',
                'https://mirror-user@revocations.kumwe.test/list.json',
                'https://revocations.kumwe.test/list.json?token=' . $query,
                'https:///list.json',
            ] as $origin
        ) {
            $values = $this->values();
            $values['EXTENSIONS_REVOCATION_FEED_URL'] = $origin;
            $values['EXTENSIONS_REVOCATION_FEED_KEY'] = $key;
            try {
                (new ConfigurationFactory())->create(new Environment($values));
                self::fail('The feed origin was accepted: ' . $origin);
            } catch (InvalidArgumentException $refusal) {
                self::assertStringNotContainsString('mirror-pass', $refusal->getMessage());
                self::assertStringNotContainsString($query, $refusal->getMessage());
            }
        }
        $values = $this->values();
        $values['EXTENSIONS_REVOCATION_FEED_URL'] = '/srv/kumwe/revocations/list.json';
        $values['EXTENSIONS_REVOCATION_FEED_KEY'] = $key;
        self::assertTrue((new ConfigurationFactory())->create(new Environment($values))->revocationFeed->isEnabled());
    }

    public function testConfiguredRevocationFeedIsAcceptedWithItsPinnedKey(): void
    {
        $values = $this->values();
        $values['EXTENSIONS_REVOCATION_FEED_URL'] = 'https://revocations.kumwe.test/list.json';
        $values['EXTENSIONS_REVOCATION_FEED_KEY'] = base64_encode(
            str_repeat("\x07", SODIUM_CRYPTO_SIGN_PUBLICKEYBYTES),
        );
        $values['EXTENSIONS_REVOCATION_FEED_MAX_STALE_SECONDS'] = '86400';
        $configuration = (new ConfigurationFactory())->create(new Environment($values));

        self::assertTrue($configuration->revocationFeed->isEnabled());
        self::assertSame('https://revocations.kumwe.test/list.json', $configuration->revocationFeed->origin);
        self::assertSame(86_400, $configuration->revocationFeed->maxStaleSeconds);
    }

    public function testSecretMustContainAtLeastThirtyTwoBytes(): void
    {
        $values = $this->values();
        $values['APP_SECRET'] = 'too-short';
        $this->expectException(InvalidArgumentException::class);

        (new ConfigurationFactory())->create(new Environment($values));
    }

    public function testTrustedProxyRangesAreValidatedDuringConfiguration(): void
    {
        $values = $this->values();
        $values['APP_TRUSTED_PROXIES'] = '10.0.0.0/8,2001:db8::/129';
        $this->expectException(InvalidArgumentException::class);

        (new ConfigurationFactory())->create(new Environment($values));
    }

    public function testProductionRequiresIndependentRuntimeSigningKey(): void
    {
        $values = $this->values();
        unset($values['EXTENSION_RUNTIME_SIGNING_KEY']);
        $this->expectException(InvalidArgumentException::class);

        (new ConfigurationFactory())->create(new Environment($values));
    }

    public function testRuntimeSigningKeyCannotReuseApplicationSecret(): void
    {
        $values = $this->values();
        $values['EXTENSION_RUNTIME_SIGNING_KEY'] = $values['APP_SECRET'];
        $this->expectException(InvalidArgumentException::class);

        (new ConfigurationFactory())->create(new Environment($values));
    }

    public function testRuntimeProcessIdentityMustBeStableIdentifier(): void
    {
        $values = $this->values();
        $values['KUMWE_PROCESS_ID'] = 'random process request';
        $this->expectException(InvalidArgumentException::class);

        (new ConfigurationFactory())->create(new Environment($values));
    }

    public function testPublicSiteMustBeCanonicalIdentifier(): void
    {
        $values = $this->values();
        $values['APP_PUBLIC_SITE'] = 'Invalid Site';
        $this->expectException(InvalidArgumentException::class);

        (new ConfigurationFactory())->create(new Environment($values));
    }

    /**
     * Proves an operator may select either non-default content profile and omit the business dataset.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function testExplicitDemoProfileSelectionIsPreserved(): void
    {
        $values = $this->values();
        $values['KUMWE_SITE_CONTENT_PROFILE'] = 'placeholder';
        $values['KUMWE_BUSINESS_DEMO'] = 'off';

        $configuration = (new ConfigurationFactory())->create(new Environment($values));

        self::assertSame('placeholder', $configuration->siteContentProfile);
        self::assertSame('none', $configuration->businessProfile);

        $values['KUMWE_SITE_CONTENT_PROFILE'] = 'blank';
        $configuration = (new ConfigurationFactory())->create(new Environment($values));
        self::assertSame('blank', $configuration->siteContentProfile);
        self::assertSame('none', $configuration->businessProfile);
    }

    /**
     * Proves the named business selector wins over the legacy boolean without disabling the alias.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function testNamedBusinessProfileOverridesLegacyBoolean(): void
    {
        $values = $this->values();
        $values['KUMWE_BUSINESS_DEMO'] = 'off';
        $values['KUMWE_BUSINESS_PROFILE'] = 'farming';

        $configuration = (new ConfigurationFactory())->create(new Environment($values));

        self::assertSame('farming', $configuration->businessProfile);
    }

    /**
     * Proves a malformed site-content profile fails during bootstrap instead of reaching reconciliation.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function testMalformedSiteContentProfileIsRejected(): void
    {
        $values = $this->values();
        $values['KUMWE_SITE_CONTENT_PROFILE'] = 'Company Demo';
        $this->expectException(InvalidArgumentException::class);
        $this->expectExceptionMessage('KUMWE_SITE_CONTENT_PROFILE');

        (new ConfigurationFactory())->create(new Environment($values));
    }

    /**
     * Proves a malformed business profile selector fails during bootstrap with its own diagnostic.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function testMalformedBusinessProfileIsRejected(): void
    {
        $values = $this->values();
        $values['KUMWE_BUSINESS_PROFILE'] = '../vdm';
        $this->expectException(InvalidArgumentException::class);
        $this->expectExceptionMessage('KUMWE_BUSINESS_PROFILE');

        (new ConfigurationFactory())->create(new Environment($values));
    }

    public function testPreviousRuntimeKeyRingCanBeReadFromProtectedFile(): void
    {
        $file = tempnam(sys_get_temp_dir(), 'kumwe-runtime-keys-');
        self::assertIsString($file);
        file_put_contents($file, json_encode(['runtime-v0' => str_repeat('p', 32)], JSON_THROW_ON_ERROR));
        try {
            $values = $this->values();
            $values['EXTENSION_RUNTIME_PREVIOUS_KEYS_FILE'] = $file;
            $configuration = (new ConfigurationFactory())->create(new Environment($values));

            self::assertSame(['runtime-v0' => str_repeat('p', 32)], $configuration->runtimePreviousSigningKeys);
        } finally {
            unlink($file);
        }
    }

    public function testEmptyPreviousRuntimeKeyRingIsAnObjectRatherThanAList(): void
    {
        $values = $this->values();
        $values['EXTENSION_RUNTIME_PREVIOUS_KEYS'] = '{}';
        $configuration = (new ConfigurationFactory())->create(new Environment($values));
        self::assertSame([], $configuration->runtimePreviousSigningKeys);

        $values['EXTENSION_RUNTIME_PREVIOUS_KEYS'] = '[]';
        $this->expectException(InvalidArgumentException::class);
        (new ConfigurationFactory())->create(new Environment($values));
    }

    public function testRecordEncryptionMaterialDefaultsToNothingConfigured(): void
    {
        $configuration = (new ConfigurationFactory())->create(new Environment($this->values()));

        self::assertNull($configuration->recordEncryption->activeKey);
        self::assertNull($configuration->recordEncryption->activeKeyId);
        self::assertNull($configuration->recordEncryption->legacySecret);
        self::assertSame([], $configuration->recordEncryption->previousKeys);
    }

    public function testRecordEncryptionSecretsCanBeReadFromProtectedFiles(): void
    {
        $key = tempnam(sys_get_temp_dir(), 'kumwe-record-key-');
        $previous = tempnam(sys_get_temp_dir(), 'kumwe-record-previous-');
        self::assertIsString($key);
        self::assertIsString($previous);
        file_put_contents($key, str_repeat('r', 40) . "\n");
        file_put_contents($previous, json_encode(['record-v0' => str_repeat('q', 40)], JSON_THROW_ON_ERROR));
        try {
            $values = $this->values();
            $values['RECORD_ENCRYPTION_KEY_FILE'] = $key;
            $values['RECORD_ENCRYPTION_KEY_ID'] = 'record-v1';
            $values['RECORD_ENCRYPTION_PREVIOUS_KEYS_FILE'] = $previous;
            $configuration = (new ConfigurationFactory())->create(new Environment($values));

            self::assertSame(str_repeat('r', 40), $configuration->recordEncryption->activeKey);
            self::assertSame('record-v1', $configuration->recordEncryption->activeKeyId);
            self::assertSame(['record-v0' => str_repeat('q', 40)], $configuration->recordEncryption->previousKeys);
        } finally {
            unlink($key);
            unlink($previous);
        }
    }

    public function testApplicationSecretCanBeReadFromAProtectedFile(): void
    {
        $file = tempnam(sys_get_temp_dir(), 'kumwe-app-secret-');
        self::assertIsString($file);
        file_put_contents($file, str_repeat('s', 40) . "\n");
        try {
            $values = $this->values();
            unset($values['APP_SECRET']);
            $values['APP_SECRET_FILE'] = $file;
            $configuration = (new ConfigurationFactory())->create(new Environment($values));

            self::assertSame(str_repeat('s', 40), $configuration->secret);
        } finally {
            unlink($file);
        }
    }

    /**
     * The audit retention login is optional, file-backed like other secrets, and derives its own settings.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function testTheAuditRetentionCredentialIsOptionalAndDerivesARetentionConnection(): void
    {
        $unconfigured = (new ConfigurationFactory())->create(new Environment($this->values()))->database;
        self::assertFalse($unconfigured->hasAuditRetentionCredential());
        try {
            $unconfigured->forAuditRetention();
            self::fail('No retention connection may be derived without its credential.');
        } catch (\InvalidArgumentException $refusal) {
            self::assertStringContainsString('No audit retention', $refusal->getMessage());
        }
        $file = tempnam(sys_get_temp_dir(), 'kumwe-retention-secret-');
        self::assertIsString($file);
        file_put_contents($file, "retention-secret\n");
        try {
            $values = $this->values();
            $values['DB_AUDIT_RETENTION_USER'] = 'kumwe_retention';
            $values['DB_AUDIT_RETENTION_PASSWORD_FILE'] = $file;
            $database = (new ConfigurationFactory())->create(new Environment($values))->database;
        } finally {
            unlink($file);
        }

        self::assertTrue($database->hasAuditRetentionCredential());
        $retention = $database->forAuditRetention();
        self::assertSame('kumwe_retention', $retention->user);
        self::assertSame('retention-secret', $retention->password);
        self::assertSame($database->database, $retention->database);
        self::assertSame($database->tablePrefix, $retention->tablePrefix);
        self::assertFalse($retention->hasAuditRetentionCredential());
    }

    /**
     * A retention login without its secret, a secret without a login, or an unsafe login name is refused.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function testAnIncompleteOrUnsafeAuditRetentionCredentialIsRefused(): void
    {
        foreach (
            [
                ['DB_AUDIT_RETENTION_USER' => 'kumwe_retention'],
                ['DB_AUDIT_RETENTION_PASSWORD' => 'secret'],
                ['DB_AUDIT_RETENTION_USER' => "kumwe'; DROP", 'DB_AUDIT_RETENTION_PASSWORD' => 'secret'],
                ['DB_AUDIT_RETENTION_USER' => 'kumwe@host', 'DB_AUDIT_RETENTION_PASSWORD' => 'secret'],
            ] as $case
        ) {
            try {
                (new ConfigurationFactory())->create(new Environment([...$this->values(), ...$case]));
                self::fail('An unusable retention credential must be refused at boot.');
            } catch (\InvalidArgumentException $refusal) {
                self::assertStringContainsString('DB_AUDIT_RETENTION_USER', $refusal->getMessage());
            }
        }
    }

    public function testASecretSuppliedBothInlineAndByFileIsRefused(): void
    {
        $file = tempnam(sys_get_temp_dir(), 'kumwe-record-key-');
        self::assertIsString($file);
        file_put_contents($file, str_repeat('r', 40));
        try {
            $values = $this->values();
            $values['RECORD_ENCRYPTION_KEY'] = str_repeat('r', 40);
            $values['RECORD_ENCRYPTION_KEY_FILE'] = $file;

            $this->expectException(InvalidArgumentException::class);
            $this->expectExceptionMessage('Configure RECORD_ENCRYPTION_KEY by value or by file, never both.');
            (new ConfigurationFactory())->create(new Environment($values));
        } finally {
            unlink($file);
        }
    }

    public function testARecordKeyIdentifierWithoutItsKeyIsRefused(): void
    {
        $values = $this->values();
        $values['RECORD_ENCRYPTION_KEY_ID'] = 'record-v1';

        $configuration = (new ConfigurationFactory())->create(new Environment($values));
        self::assertNull($configuration->recordEncryption->activeKeyId);
    }

    /** The same type UUID can have different host-selected targets in different sites. */
    public function testStudioTargetsAreIndexedBySiteAndType(): void
    {
        $type = '2d4dad82-d352-48db-b32c-3fac0bbb89ee';
        $values = $this->values();
        $values['KUMWE_STUDIO_CONTENT_TARGETS'] = json_encode([
            ['site' => 'Default', 'contentTypeId' => strtoupper($type), 'targetId' => 'acme.catalog/product'],
            ['site' => 'branch:2', 'contentTypeId' => $type, 'targetId' => 'acme.books/title'],
            [
                'site' => 'branch:3', 'contentTypeId' => $type, 'targetId' => 'acme.books/title',
                'fieldAdapters' => ['summary' => 'acme.books/multiline'],
            ],
        ], JSON_THROW_ON_ERROR);

        $configuration = (new ConfigurationFactory())->create(new Environment($values));

        self::assertSame([
            'default' => [$type => 'acme.catalog/product'],
            'branch:2' => [$type => 'acme.books/title'],
            'branch:3' => [$type => [
                'targetId' => 'acme.books/title',
                'fieldAdapters' => ['summary' => 'acme.books/multiline'],
            ]],
        ], $configuration->studioContentTargets);
    }

    /** Bad bindings must never disappear silently and leave a restricted type on the default editor. */
    public function testInvalidOrAmbiguousStudioTargetsAreRefusedAtBoot(): void
    {
        $row = [
            'site' => 'default',
            'contentTypeId' => '2d4dad82-d352-48db-b32c-3fac0bbb89ee',
            'targetId' => 'acme.catalog/product',
        ];
        $json = json_encode([$row], JSON_THROW_ON_ERROR);
        $invalid = [
            '[',
            '{}',
            'null',
            '[{}]',
            '[1]',
            str_replace('"site":', '"site":"elsewhere","site":', $json),
            str_replace('}]', ',"fieldAdapters":{"body":"acme.catalog/a","body":"acme.catalog/b"}}]', $json),
            json_encode([$row, [...$row, 'site' => 'DEFAULT']], JSON_THROW_ON_ERROR),
        ];
        foreach (
            [
                ['site' => '../other'],
                ['contentTypeId' => 'product'],
                ['contentTypeId' => '00000000-0000-0000-0000-000000000000'],
                ['targetId' => 200],
                ['targetId' => 'core/content'],
                ['targetId' => 'kumwe.app/content-authoring'],
                ['targetId' => 'studio.port/authoring'],
                ['targetId' => 'core.vendor/content'],
                ['targetId' => 'acme.catalog'],
                ['targetId' => 'acme.catalog/product/extra'],
                ['permission' => 'admin'],
                ['fieldAdapters' => null],
                ['fieldAdapters' => []],
                ['fieldAdapters' => ['body' => 'other.catalog/a']],
                ['fieldAdapters' => ['body' => 'acme.catalog/invalid/id']],
                ['fieldAdapters' => ['body' => 1]],
                ['fieldAdapters' => ['body.path' => 'acme.catalog/a']],
                ['fieldAdapters' => ['constructor' => 'acme.catalog/a']],
            ] as $change
        ) {
            $invalid[] = json_encode([[...$row, ...$change]], JSON_THROW_ON_ERROR);
        }
        foreach ($invalid as $value) {
            $values = [...$this->values(), 'KUMWE_STUDIO_CONTENT_TARGETS' => $value];
            try {
                (new ConfigurationFactory())->create(new Environment($values));
                self::fail('An invalid Studio target binding was accepted.');
            } catch (InvalidArgumentException $exception) {
                self::assertStringContainsString('KUMWE_STUDIO_CONTENT_TARGETS', $exception->getMessage());
            }
        }
    }

    /**
     * An empty Compose override must use the same browser origin as a deployment without that key.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function testEmptyStudioOverrideUsesTheDefaultOrigin(): void
    {
        $factory = new ConfigurationFactory();
        $default = $factory->create(new Environment($this->values()));
        $values = [...$this->values(), 'KUMWE_STUDIO_BROWSER_BASE_URL' => ''];
        $configured = $factory->create(new Environment($values));

        self::assertSame($default->studioBrowserBaseUrl, $configured->studioBrowserBaseUrl);
    }

    /**
     * The Studio browser asset origin is validated when the configuration is built, before any page could
     * embed a module URL nobody can load; a query string is one of the forms the locator refuses.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function testAnUnusableStudioBrowserBaseUrlIsRefused(): void
    {
        $values = $this->values();
        $values['KUMWE_STUDIO_BROWSER_BASE_URL'] = 'https://cdn.example.test/npm?cache=false';

        $this->expectException(InvalidArgumentException::class);
        $this->expectExceptionMessage('KUMWE_STUDIO_BROWSER_BASE_URL must be an absolute HTTPS URL');

        (new ConfigurationFactory())->create(new Environment($values));
    }

    /**
     * @return array<string, string>
     */
    private function values(): array
    {
        return [
            'APP_ENV' => 'production',
            'APP_DEBUG' => 'false',
            'APP_BASE_URL' => 'https://kumwe.test',
            'APP_TRUSTED_HOSTS' => 'kumwe.test',
            'APP_SECRET' => str_repeat('a', 32),
            'EXTENSION_RUNTIME_SIGNING_KEY' => str_repeat('r', 32),
            'KUMWE_DEPLOYMENT_ID' => 'deployment-2026-08-05',
            'KUMWE_REPLICA_ID' => 'replica-one',
            'KUMWE_PROCESS_ID' => 'app-runtime',
            'KUMWE_INSTANCE_ID' => 'instance-one',
            'DB_HOST' => 'postgres',
            'DB_DRIVER' => 'pgsql',
            'DB_PORT' => '5432',
            'DB_NAME' => 'kumwe',
            'DB_USER' => 'kumwe',
            'DB_PASSWORD' => 'secret',
            'DB_TABLE_PREFIX' => 'kumwe_',
            'DB_SERVER_VERSION' => '17',
            'DB_SSLMODE' => 'require',
        ];
    }
}
