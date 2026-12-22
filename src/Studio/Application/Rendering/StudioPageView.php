<?php

declare(strict_types=1);

namespace Kumwe\App\Studio\Application\Rendering;

/**
 * Present the same authorized Studio fragment in a preview, on the homepage and at a public path.
 *
 * @since  2.0.0
 */
final readonly class StudioPageView
{
    /**
     * The type seeded by DocumentContentTypesMigration. A title or a menu alias can change at any time.
     *
     * @var    string
     * @since  2.0.0
     */
    public const string DOCUMENT_TYPE_ID = '018f22e2-7c8b-7ab0-8f3a-88e8026bb410';

    /**
     * @param   string   $title          Visible entry title.
     * @param   string   $html           Admitted Producer fragment.
     * @param   ?string  $contentTypeId  Pinned content type, if the preview has one.
     *
     * @return  array{title: string, data: array{}, body_html: string, print_document?: true}
     *
     * @since   2.0.0
     */
    public static function entry(string $title, string $html, ?string $contentTypeId): array
    {
        $entry = ['title' => $title, 'data' => [], 'body_html' => $html];
        if ($contentTypeId === self::DOCUMENT_TYPE_ID) {
            $entry['print_document'] = true;
        }

        return $entry;
    }
}
