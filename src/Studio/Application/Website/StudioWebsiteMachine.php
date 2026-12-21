<?php

declare(strict_types=1);

namespace Kumwe\App\Studio\Application\Website;

use InvalidArgumentException;
use JsonException;
use Kumwe\Content\Domain\VersionConflict;
use Kumwe\Context\Value\ExecutionContext;
use Kumwe\Producer\Canonical\CanonicalJson;
use stdClass;

/**
 * A lossless machine envelope shared by REST, CLI and MCP. Serializing Studio's profile once
 * preserves empty objects and lists through array-based transports and idempotency stores.
 *
 * @since  2.0.0
 */
final readonly class StudioWebsiteMachine
{
    /**
     * Bind every transport to the same design used by the administrator and public site.
     *
     * @param  StudioWebsite  $website  Authoritative Studio design.
     *
     * @since  2.0.0
     */
    public function __construct(private StudioWebsite $website)
    {
    }

    /**
     * Prove the operator may manage this public site before reading a replay ledger.
     *
     * @param   ExecutionContext  $context  Authenticated machine actor and site.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    public function authorize(ExecutionContext $context): void
    {
        $this->website->authorize($context);
    }

    /**
     * Read the current profile for a settings manager.
     *
     * @param   ExecutionContext  $context  Authenticated machine actor and site.
     *
     * @return  array{revision: int, styleJson: string}  Version and canonical JSON object.
     *
     * @since   2.0.0
     */
    public function read(ExecutionContext $context): array
    {
        $this->authorize($context);
        return self::document($this->website->current());
    }

    /**
     * Replace a profile using the exact revision this caller read.
     *
     * @param   ExecutionContext  $context  Authenticated machine actor and site.
     * @param   mixed             $input    Revision and siteStyle JSON in a closed request object.
     *
     * @return  array{revision: int, styleJson: string}  New version and canonical JSON object.
     *
     * @throws  VersionConflict  If a concurrent save won.
     * @throws  InvalidArgumentException  For an unreadable or unsupported design.
     *
     * @since   2.0.0
     */
    public function update(ExecutionContext $context, mixed $input): array
    {
        if (
            !$input instanceof stdClass
            || count(get_object_vars($input)) !== 2
            || !is_int($input->revision ?? null)
            || !is_string($input->styleJson ?? null)
            || strlen($input->styleJson) > 524288
        ) {
            throw new InvalidArgumentException('Expected a revision and a Studio styleJson string.');
        }
        try {
            $style = CanonicalJson::decode($input->styleJson);
        } catch (JsonException $exception) {
            throw new InvalidArgumentException('Invalid Studio styleJson.', 0, $exception);
        }
        if (!$style instanceof stdClass) {
            throw new InvalidArgumentException('The Studio design must be a JSON object.');
        }
        $saved = $this->website->save($context, $input->revision, $style);
        if ($saved === null) {
            throw new VersionConflict($input->revision, $this->website->current()->revision);
        }

        return self::document($saved);
    }

    /**
     * Return the exact version written even if another editor has since saved again.
     *
     * @param   StudioWebsiteProfile  $profile  Admitted Studio profile.
     *
     * @return  array{revision: int, styleJson: string}
     *
     * @since   2.0.0
     */
    private static function document(StudioWebsiteProfile $profile): array
    {
        return ['revision' => $profile->revision, 'styleJson' => CanonicalJson::stringify($profile->style, 64)];
    }
}
