<?php

declare(strict_types=1);

namespace Kumwe\App\Tests\Unit\BusinessRecord\Application;

use Kumwe\App\BusinessRecord\Application\BusinessRecordService;
use Kumwe\App\Application\Authorization\SystemIdentity;
use Kumwe\App\BusinessRecord\Application\PolicyBusinessRecordReader;
use Kumwe\App\BusinessSurface\Application\Custom\CustomBusinessInvocationScope;
use Kumwe\App\Tests\Support\CoordinateExecutionContext;
use Kumwe\App\Extension\Runtime\ExtensionExecutionContext;
use Kumwe\BusinessSurface\Contract\Application\Custom\CustomBusinessContext;
use Kumwe\Context\Value\ExecutionContext as HostExecutionContext;
use Kumwe\Context\Value\SiteContext;
use Kumwe\Extension\Spi\Application\ExecutionContext;
use Kumwe\Extension\Spi\BusinessRecord\Application\BusinessRecordReadRequest;
use Kumwe\Record\Query\RecordQuerySpecification;
use PHPUnit\Framework\Attributes\CoversClass;
use PHPUnit\Framework\TestCase;
use ReflectionClass;
use RuntimeException;
use stdClass;

#[CoversClass(PolicyBusinessRecordReader::class)]
/**
 * Proves the SDK reader port refuses any execution context the host did not itself issue.
 *
 * @since  2.0.0
 */
final class PolicyBusinessRecordReaderTest extends TestCase
{
    /**
     * Prove a context that merely implements the public interface carries no authority.
     *
     * The SDK contract is explicit that implementing the interface is not proof of authority: only the
     * concrete host-issued context, whose provenance the authorization gateway later verifies, may reach
     * `BusinessRecordService::browse()`. A context minted by extension code is refused before any policy
     * work begins.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function testAContextTheHostDidNotIssueIsRefusedBeforeAnyPolicyWork(): void
    {
        $service = (new ReflectionClass(BusinessRecordService::class))->newInstanceWithoutConstructor();
        $reader = new PolicyBusinessRecordReader($service);
        $foreign = new class implements ExecutionContext {
            /**
             * Return the fixed site coordinate carried by this forged probe.
             *
             * @return  string  Site identifier.
             *
             * @since   2.0.0
             */
            public function siteIdentifier(): string
            {
                return 'default';
            }

            /**
             * Return the fixed actor coordinate carried by this forged probe.
             *
             * @return  string  Actor identifier.
             *
             * @since   2.0.0
             */
            public function actorId(): string
            {
                return '018f22e2-7c8b-7ab0-8f3a-88e8026bb901';
            }

            /**
             * Return no organization scope for this forged probe.
             *
             * @return  ?string  Always null.
             *
             * @since   2.0.0
             */
            public function organizationIdentifier(): ?string
            {
                return null;
            }

            /**
             * Return no workspace scope for this forged probe.
             *
             * @return  ?string  Always null.
             *
             * @since   2.0.0
             */
            public function workspaceIdentifier(): ?string
            {
                return null;
            }

            /**
             * Return the fixed request coordinate carried by this forged probe.
             *
             * @return  string  Request identifier.
             *
             * @since   2.0.0
             */
            public function requestId(): string
            {
                return 'forged-request';
            }

            /**
             * Return the fixed correlation coordinate carried by this forged probe.
             *
             * @return  string  Correlation identifier.
             *
             * @since   2.0.0
             */
            public function correlationId(): string
            {
                return 'forged-correlation';
            }

            /**
             * Return the fixed delivery surface carried by this forged probe.
             *
             * @return  string  Delivery surface name.
             *
             * @since   2.0.0
             */
            public function deliverySurface(): string
            {
                return 'http';
            }
        };

        $this->expectException(RuntimeException::class);
        $this->expectExceptionMessage('host-issued execution context');

        $reader->readPage(new BusinessRecordReadRequest(
            $foreign,
            'acme.assets.item',
            new RecordQuerySpecification(),
        ));
    }

    /**
     * Prove a configured invocation scope resolves nothing while no custom invocation is executing.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function testAContextNamingAHostContextIsRefusedOutsideAnyCustomInvocation(): void
    {
        $service = (new ReflectionClass(BusinessRecordService::class))->newInstanceWithoutConstructor();
        $reader = new PolicyBusinessRecordReader($service, new CustomBusinessInvocationScope());

        $this->expectException(RuntimeException::class);
        $this->expectExceptionMessage('host-issued execution context');

        $reader->readPage(new BusinessRecordReadRequest(
            new CoordinateExecutionContext(self::host('request-1')),
            'acme.assets.item',
            new RecordQuerySpecification(),
        ));
    }

    /**
     * Prove an SDK context naming the exact same request is refused inside the scope.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function testAnSdkImpersonationOfTheCurrentInvocationIsRefusedInsideTheScope(): void
    {
        $service = (new ReflectionClass(BusinessRecordService::class))->newInstanceWithoutConstructor();
        $invocations = new CustomBusinessInvocationScope();
        $reader = new PolicyBusinessRecordReader($service, $invocations);
        $host = self::host('request-1');
        $issued = new CustomBusinessContext($host);
        $invocations->enter($host, $issued);
        try {
            foreach (
                [
                new CoordinateExecutionContext($host),
                ExtensionExecutionContext::of(self::host('request-2')),
                clone $issued,
                ] as $foreign
            ) {
                try {
                    $reader->readPage(new BusinessRecordReadRequest(
                        $foreign,
                        'acme.assets.item',
                        new RecordQuerySpecification(),
                    ));
                    self::fail('A foreign request reached the record service.');
                } catch (RuntimeException $exception) {
                    self::assertStringContainsString('host-issued execution context', $exception->getMessage());
                }
            }
        } finally {
            $invocations->leave();
        }
    }

    /**
     * Issue a system context on the default site for one request identifier.
     *
     * @param   string  $requestId  Request identifier distinguishing the context.
     *
     * @return  HostExecutionContext  Host-issued context.
     *
     * @since   2.0.0
     */
    private static function host(string $requestId): HostExecutionContext
    {
        return HostExecutionContext::issueSystem(
            new stdClass(),
            SystemIdentity::Worker,
            SiteContext::default(),
            $requestId,
        );
    }
}
