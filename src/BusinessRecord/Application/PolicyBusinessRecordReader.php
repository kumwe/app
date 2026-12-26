<?php

declare(strict_types=1);

namespace Kumwe\App\BusinessRecord\Application;

use Kumwe\BusinessSurface\Contract\Application\Custom\CustomBusinessContext;
use Kumwe\App\BusinessRecord\Application\Query\BrowseRecordsQuery;
use Kumwe\App\BusinessSurface\Application\Custom\CustomBusinessInvocationScope;
use Kumwe\Extension\Spi\BusinessRecord\Application\BusinessRecordPage;
use Kumwe\Extension\Spi\BusinessRecord\Application\BusinessRecordReader;
use Kumwe\Extension\Spi\BusinessRecord\Application\BusinessRecordReadRequest;
use RuntimeException;
use Kumwe\App\Extension\Runtime\ExtensionExecutionContext;

/**
 * Host implementation of the SDK business-record reader port for in-process extension code.
 *
 * Extensions resolve this port from their restricted container and hand it a request typed against the
 * public SDK interfaces only. Every disclosure still runs through `BusinessRecordService::browse()`, so
 * capability, scope, row and field policy are applied exactly as they are for the host's own delivery
 * paths — the port narrows the surface, it never adds authority. The SDK contract requires proof that
 * the request carries the concrete host-issued execution context, because implementing the public
 * context interface is not authority: a context minted by extension code is refused here before any
 * policy work begins. A custom handler can also pass its exact detached projection while
 * the host is executing that callback. Copies and retained projections confer no authority.
 *
 * @since  2.0.0
 */
final readonly class PolicyBusinessRecordReader implements BusinessRecordReader
{
    /**
     * Bind the port to the one policy-enforcing browse service.
     *
     * @param  BusinessRecordService           $records      Host service that authorizes and executes every browse.
     * @param  ?CustomBusinessInvocationScope  $invocations  Custom business invocations the dispatcher is executing,
     *         or null for a reader that honours host envelopes only.
     *
     * @since  2.0.0
     */
    public function __construct(
        private BusinessRecordService $records,
        private ?CustomBusinessInvocationScope $invocations = null,
    ) {
    }

    /**
     * Disclose one policy-admitted page for a host-authorized extension request.
     *
     * @param   BusinessRecordReadRequest  $query  Request naming the definition, scope and page wanted.
     *
     * @return  BusinessRecordPage  Bounded page of disclosure-safe record views.
     *
     * @throws  RuntimeException  When the request carries neither the concrete host-issued execution
     *          context nor the exact context issued for the active custom callback.
     *
     * @since   2.0.0
     */
    public function readPage(BusinessRecordReadRequest $query): BusinessRecordPage
    {
        if ($query->context instanceof CustomBusinessContext) {
            $context = $this->invocations?->hostFor($query->context);
        } else {
            $context = $this->invocations?->active() === true
                ? null
                : ExtensionExecutionContext::host($query->context);
        }
        if ($context === null) {
            throw new RuntimeException('Business-record disclosure requires the host-issued execution context.');
        }

        return $this->records->browse(new BrowseRecordsQuery(
            $context,
            $query->definitionIdentifier,
            $query->specification,
            $query->organizationIdentifier,
            $query->purpose,
        ));
    }
}
