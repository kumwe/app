<?php

declare(strict_types=1);

namespace Kumwe\App\Tests\Unit\BusinessSurface\Application\Custom;

use Kumwe\App\Application\Authorization\SystemIdentity;
use Kumwe\App\BusinessSurface\Application\Custom\CustomBusinessInvocationScope;
use Kumwe\BusinessSurface\Contract\Application\Custom\CustomBusinessContext;
use Kumwe\Context\Value\ExecutionContext;
use Kumwe\Context\Value\SiteContext;
use LogicException;
use PHPUnit\Framework\Attributes\CoversClass;
use PHPUnit\Framework\TestCase;
use stdClass;

#[CoversClass(CustomBusinessInvocationScope::class)]
/**
 * Proves the invocation scope resolves only the host context of the custom invocation currently running.
 *
 * @since  2.0.0
 */
final class CustomBusinessInvocationScopeTest extends TestCase
{
    /**
     * Prove that outside any invocation no context resolves, whatever coordinates it names.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function testNothingResolvesOutsideAnInvocation(): void
    {
        $scope = new CustomBusinessInvocationScope();
        $host = self::context('request-1');

        self::assertNull($scope->hostFor(new CustomBusinessContext($host)));
    }

    /**
     * Prove the running invocation resolves for the exact issued object and stops once left.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function testTheRunningInvocationResolvesOnlyForTheIssuedContext(): void
    {
        $scope = new CustomBusinessInvocationScope();
        $host = self::context('request-1');

        $issued = new CustomBusinessContext($host);
        $scope->enter($host, $issued);
        self::assertSame($host, $scope->hostFor($issued));
        self::assertNull($scope->hostFor(clone $issued));
        self::assertNull($scope->hostFor(new CustomBusinessContext($host)));
        $scope->leave();
        self::assertNull($scope->hostFor($issued));
        $scope->enter($host, new CustomBusinessContext($host));
        self::assertNull($scope->hostFor($issued));
        $scope->leave();
    }

    /**
     * Prove a context naming another request's coordinates resolves to nothing while an invocation runs.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function testAContextNamingOtherCoordinatesResolvesToNothing(): void
    {
        $scope = new CustomBusinessInvocationScope();
        $running = self::context('request-1');
        $other = self::context('request-2');

        $scope->enter($running, new CustomBusinessContext($running));
        $resolved = $scope->hostFor(new CustomBusinessContext($other));
        $scope->leave();

        self::assertNull($resolved);

        $this->expectException(LogicException::class);
        $scope->enter($running, new CustomBusinessContext($other));
    }

    /**
     * Prove nested invocations resolve the innermost context first and unwind to the outer one.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function testNestedInvocationsResolveInnermostFirstAndUnwind(): void
    {
        $scope = new CustomBusinessInvocationScope();
        $outer = self::context('request-outer');
        $inner = self::context('request-inner');

        $outerIssued = new CustomBusinessContext($outer);
        $scope->enter($outer, $outerIssued);
        $innerIssued = new CustomBusinessContext($inner);
        $scope->enter($inner, $innerIssued);
        $insideInner = [
            $scope->hostFor($innerIssued),
            $scope->hostFor($outerIssued),
        ];
        $scope->leave();
        $afterInner = $scope->hostFor($outerIssued);
        $scope->leave();

        self::assertSame([$inner, null], $insideInner);
        self::assertSame($outer, $afterInner);
        self::assertNull($scope->hostFor($outerIssued));
    }

    /**
     * Prove leaving a scope no invocation entered is a programming error, not a silent no-op.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function testLeavingWithoutAnInvocationIsRefused(): void
    {
        $scope = new CustomBusinessInvocationScope();

        $this->expectException(LogicException::class);
        $this->expectExceptionMessage('No custom business invocation is executing.');

        $scope->leave();
    }

    /**
     * Issue a system context on the default site for one request identifier.
     *
     * @param   string  $requestId  Request identifier distinguishing the context.
     *
     * @return  ExecutionContext  Host-issued context.
     *
     * @since   2.0.0
     */
    private static function context(string $requestId): ExecutionContext
    {
        return ExecutionContext::issueSystem(
            new stdClass(),
            SystemIdentity::Worker,
            SiteContext::default(),
            $requestId,
        );
    }
}
