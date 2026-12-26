<?php

declare(strict_types=1);

namespace Kumwe\App\BusinessSurface\Application\Custom;

use Kumwe\Context\Value\ExecutionContext;
use Kumwe\BusinessSurface\Contract\Application\Custom\CustomBusinessContext;
use LogicException;

/**
 * Bind a detached callback context to host authority for the lifetime of one dispatch.
 *
 * A new projection with equal coordinates never inherits the binding. Nested dispatch
 * suspends the outer context until the inner handler returns or throws.
 *
 * @since  2.0.0
 */
final class CustomBusinessInvocationScope
{
    /**
     * Host contexts of the invocations currently executing, innermost last.
     *
     * @var    list<array{host: ExecutionContext, issued: CustomBusinessContext}>
     * @since  2.0.0
     */
    private array $active = [];

    /**
     * Register the host context of a custom business invocation that is about to run.
     *
     * The caller leaves the scope in a `finally` block, so a failing handler cannot leave its context behind.
     *
     * @param   ExecutionContext       $context  Host-issued context the invocation executes under.
     * @param   CustomBusinessContext  $issued   Exact projection issued to this handler.
     *
     * @throws  LogicException  When the host and callback describe different requests.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function enter(ExecutionContext $context, CustomBusinessContext $issued): void
    {
        if ((array) $issued !== (array) new CustomBusinessContext($context)) {
            throw new LogicException('Callback coordinates do not match the host invocation.');
        }
        $this->active[] = ['host' => $context, 'issued' => $issued];
    }

    /**
     * Forget the innermost invocation's host context once its handler has returned or thrown.
     *
     * @return  void
     *
     * @throws  LogicException  When no invocation is executing.
     *
     * @since   2.0.0
     */
    public function leave(): void
    {
        if ($this->active === []) {
            throw new LogicException('No custom business invocation is executing.');
        }
        array_pop($this->active);
    }

    /**
     * Tell the reader when it must reject ordinary SDK envelopes.
     *
     * @return  bool  Whether a custom handler currently owns the call.
     *
     * @since   2.0.0
     */
    public function active(): bool
    {
        return $this->active !== [];
    }

    /**
     * Resolve only the exact object issued to the innermost active handler.
     *
     * @param   CustomBusinessContext  $context  Projection supplied to the record reader.
     *
     * @return  ?ExecutionContext  Host authority or null for a copied, suspended or expired context.
     *
     * @since   2.0.0
     */
    public function hostFor(CustomBusinessContext $context): ?ExecutionContext
    {
        $last = array_key_last($this->active);
        if ($last === null) {
            return null;
        }
        $current = $this->active[$last];

        return $current['issued'] === $context ? $current['host'] : null;
    }
}
