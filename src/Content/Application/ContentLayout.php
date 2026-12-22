<?php

declare(strict_types=1);

namespace Kumwe\App\Content\Application;

use Kumwe\Content\Domain\ContentTypeDefinition;

/**
 * Fields consumed by the admitted visual design of one exact Content type version.
 *
 * @since  2.0.0
 */
final readonly class ContentLayout
{
    /**
     * Bind the selection to the authoritative definition rather than accepting client field exemptions.
     *
     * @param  ContentTypeDefinition  $type    Definition used when admitting the layout.
     * @param  list<string>           $fields  Storage keys used by the layout.
     *
     * @since  2.0.0
     */
    public function __construct(private ContentTypeDefinition $type, private array $fields)
    {
    }

    /**
     * Only top-level fields unused by the design may be absent. All supplied values, nested requirements,
     * and constraints still use the published schema. Never transfer a selection across a type upgrade.
     *
     * @param   ContentTypeDefinition  $type  Live definition used by the reader or writer.
     *
     * @return  array<string, mixed>  Schema for this exact layout.
     *
     * @since   2.0.0
     */
    public function schema(ContentTypeDefinition $type): array
    {
        $schema = $type->schema();
        if (
            $this->type->id === $type->id
            && $this->type->version === $type->version
            && $this->type->site->identifier() === $type->site->identifier()
            && is_array($schema['required'] ?? null)
        ) {
            $schema['required'] = array_values(array_filter(
                $schema['required'],
                fn (mixed $key): bool => in_array($key, $this->fields, true),
            ));
        }

        return $schema;
    }
}
