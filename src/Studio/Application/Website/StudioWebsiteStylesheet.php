<?php

declare(strict_types=1);

namespace Kumwe\App\Studio\Application\Website;

use InvalidArgumentException;
use Kumwe\Producer\Render\Properties;
use Kumwe\Producer\Render\RenderState;
use stdClass;

/**
 * Map Studio's Website controls to the public theme, matching renderer-web's siteCss.
 *
 * Producer supplies all block-specific styles, responsive overrides and local role resolution.
 * These selectors belong to the built-in App layout. No field is a selector, URL or raw CSS.
 *
 * @since  2.0.0
 */
final class StudioWebsiteStylesheet
{
    /**
     * Keep compact-menu selectors separate from navigation blocks in a shared region.
     *
     * @var    string
     * @since  2.0.0
     */
    private const string BARS = <<<'CSS'
        [data-studio-bar]{position:static;padding:1rem;overflow-wrap:anywhere;
          background:transparent;color:inherit;font-size:inherit;border:0;box-shadow:none;backdrop-filter:none}
        :where([data-studio-bar]) :is(h1,h2,h3){color:inherit}
        [data-studio-bar]>.site-container{display:flex;flex-wrap:wrap;align-items:center;
          justify-content:space-between;gap:1rem;min-height:0}
        [data-studio-bar]>.site-container>[data-studio-block]{flex:0 1 100%}
        [data-studio-bar]>.site-container>hr{flex:0 0 100%;border:0;border-block-start:1px solid;margin:0}
        [data-studio-bar]>.site-container>h2{margin:0;min-inline-size:0;flex:1 1 auto}
        [data-studio-site-button]{display:inline-block;text-decoration:none;
          border-radius:.45em;padding:.65em 1.15em;
          background:var(--studio-action-background,#2453bd);color:var(--studio-action-color,#fff)}
        [data-studio-menu] ul{display:flex;flex-wrap:wrap;gap:1rem;list-style:none;padding:0;margin:0}
        [data-studio-menu] summary{cursor:pointer}
        [data-studio-menu=collapse]>ul{display:none}
        [data-studio-menu] details ul{display:grid;margin-block-start:1rem}
        @media (width>=48rem){[data-studio-menu] details{display:none}[data-studio-menu=collapse]>ul{display:flex}}
        CSS;

    /**
     * Compile the global declarations linked through the digest-addressed theme stylesheet.
     *
     * @param   stdClass  $style  Schema-validated Website profile.
     *
     * @return  string  Global rules in Studio cascade order.
     *
     * @throws  InvalidArgumentException  For a value outside the closed CSS grammar.
     *
     * @since   2.0.0
     */
    public static function compile(stdClass $style): string
    {
        $css = '';
        if (
            isset($style->header) || isset($style->footer) || isset($style->menu) || isset($style->modules)
            || isset($style->headerBlocks) || isset($style->footerBlocks)
        ) {
            $css .= self::BARS;
        }
        $typography = $style->typography ?? null;
        foreach (['body', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6'] as $part) {
            $level = $typography instanceof stdClass ? ($typography->{$part} ?? null) : null;
            if ($level instanceof stdClass) {
                $css .= self::typography($part, $level);
            }
        }
        if (isset($style->contentWidth)) {
            $css .= 'body{--site-width:' . self::number($style->contentWidth) . 'px}';
        }
        if (isset($style->background)) {
            $css .= 'body,[data-studio-bar]{background:' . self::color($style->background) . '}';
        }
        if (isset($style->link)) {
            $css .= 'a[href]:where(:not(.site-edit-page,.site-button,[data-studio-site-button])){color:'
                . self::color($style->link) . '}';
        }
        foreach (['header', 'footer'] as $area) {
            $surface = $style->{$area . 'Style'} ?? null;
            $target = '.site-' . $area;
            $css .= self::surface($target, $surface);
            if ($surface instanceof stdClass && isset($surface->align)) {
                $css .= $target . '>.site-container{justify-content:' . self::alignment($surface->align) . '}';
            }
        }
        $nav = 'nav[aria-label]';
        $navigation = $style->navigation ?? null;
        $css .= self::surface($nav, $navigation);
        if ($navigation instanceof stdClass && isset($navigation->color)) {
            $css .= $nav . ' :is(li,a,button){color:' . self::color($navigation->color) . '}';
        }
        if ($navigation instanceof stdClass && isset($navigation->align)) {
            $css .= $nav . '{flex:1 1 auto}' . $nav . ' ul{justify-content:'
                . self::alignment($navigation->align) . '}';
        }
        $css .= self::surface('form input', $style->form ?? null);
        $css .= self::surface('button,.site-button,a[data-studio-site-button]', $style->button ?? null);

        return $css;
    }

    /**
     * Reuse Producer's closed surface grammar for every site-owned control.
     *
     * @param   string  $target   Hardcoded host selector.
     * @param   mixed   $surface  Optional theme surface.
     *
     * @return  string  Nothing unless the surface has declarations.
     *
     * @since   2.0.0
     */
    private static function surface(string $target, mixed $surface): string
    {
        $declarations = $surface === null ? '' : Properties::surfaceDeclarations($surface);

        return $declarations === '' ? '' : $target . '{' . $declarations . '}';
    }

    /**
     * Install defaults at each semantic level. More specific Producer selectors retain local overrides.
     *
     * @param   string    $part   Body or one of the six heading levels.
     * @param   stdClass  $level  Corresponding Website typography.
     *
     * @return  string  Default rules and compact/tablet variants.
     *
     * @since   2.0.0
     */
    private static function typography(string $part, stdClass $level): string
    {
        $scope = ':is(.site-main,[data-studio-bar])';
        $target = match ($part) {
            'body' => $scope . ',' . $scope . ' :is(p,li,td,th,blockquote)',
            'h3' => $scope . ' :is(h3,[data-studio-block=accordion-item]>details>summary)',
            default => $scope . ' ' . $part,
        };
        $props = [];
        $role = $level->default ?? null;
        if ($role instanceof stdClass && isset($role->color)) {
            $props[] = 'color:' . self::color($role->color);
        }
        if ($role instanceof stdClass && isset($role->font)) {
            $font = $role->font;
            if (!is_string($font) || !isset(RenderState::FONT_STACKS[$font])) {
                throw new InvalidArgumentException('Unknown Studio website font.');
            }
            $props[] = 'font-family:' . RenderState::FONT_STACKS[$font];
        }
        if (isset($level->style)) {
            $props[] = 'font-style:' . match ($level->style) {
                'normal' => 'normal',
                'italic' => 'italic',
                default => throw new InvalidArgumentException('Unknown Studio font style.'),
            };
        }
        if (isset($level->weight)) {
            $props[] = 'font-weight:' . match ($level->weight) {
                'regular' => '400',
                'medium' => '500',
                'bold' => '700',
                default => throw new InvalidArgumentException('Unknown Studio font weight.'),
            };
        }
        if (isset($level->size)) {
            $props[] = 'font-size:' . self::number($level->size) . 'px';
        }
        if (isset($level->letterSpacing)) {
            $props[] = 'letter-spacing:' . self::number($level->letterSpacing) . 'px';
        }
        if (isset($level->lineHeight)) {
            $props[] = 'line-height:' . self::number($level->lineHeight);
        }
        $css = $props === [] ? '' : $target . '{' . implode(';', $props) . '}';
        if ($role instanceof stdClass && isset($role->decoration)) {
            $text = $part === 'body'
                ? $scope . ' :is(p,li:not(:has(p)):not(nav *),[data-studio-site-text],[data-studio-label],'
                    . '[data-studio-badge],:is(a,span)[data-studio-part=action],'
                    . ':where(:is(article,aside)>[data-studio-part=content]:not(:has(*)):not(:empty)))'
                : $target;
            $css .= self::decoration($text, $level, $role->decoration);
        }
        if (isset($level->tabletSize)) {
            $css .= '@media (48rem<=width<75rem){' . $target . '{font-size:'
                . self::number($level->tabletSize) . 'px}}';
        }
        if (isset($level->mobileSize)) {
            $css .= '@media (width<48rem){' . $target . '{font-size:' . self::number($level->mobileSize) . 'px}}';
        }

        return $css;
    }

    /**
     * Studio's rules use logical offsets so wrapping and right-to-left titles align naturally.
     *
     * @param   string    $target      Fixed text selector.
     * @param   stdClass  $level       Website text style including a decoration.
     * @param   mixed     $decoration  Decoration from the default role.
     *
     * @return  string  Standard text decoration or the corresponding generated ornament.
     *
     * @since   2.0.0
     */
    private static function decoration(string $target, stdClass $level, mixed $decoration): string
    {
        if (in_array($decoration, ['none', 'underline', 'line-through', 'overline'], true)) {
            return $target . '{text-decoration:' . $decoration . '}';
        }
        $color = isset($level->ruleColor) ? self::color($level->ruleColor) : 'currentColor';
        $width = self::number($level->ruleWidth ?? 2);
        $gap = self::number($level->ruleGap ?? 12);
        $length = self::number($level->ruleLength ?? 100);
        $base = 'content:"";display:inline-block;vertical-align:middle;background:' . $color;
        $css = $target . '{text-decoration:none}';
        if ($decoration === 'bullet') {
            return $css . $target . '::before{' . $base . ';position:static;inline-size:' . $width
                . 'px;block-size:' . ($length / 100) . 'em;margin-inline:0 ' . $gap . 'px}';
        }
        if ($decoration !== 'line') {
            throw new InvalidArgumentException('Unknown Studio text decoration.');
        }
        $rule = $base . ';position:relative;inline-size:' . $length . '%;block-size:' . $width . 'px';

        return $css . $target . '{overflow:clip}'
            . $target . '::before{' . $rule . ';margin-inline:-' . $length . '% 0;inset-inline-end:' . $gap . 'px}'
            . $target . '::after{' . $rule . ';margin-inline-end:-' . $length . '%;inset-inline-start:' . $gap . 'px}';
    }

    /**
     * Admit only a CSS RGB literal.
     *
     * @param   mixed  $value  Candidate value.
     *
     * @return  string  Six-digit colour.
     *
     * @since   2.0.0
     */
    private static function color(mixed $value): string
    {
        if (!is_string($value) || preg_match('/^#[0-9a-fA-F]{6}$/D', $value) !== 1) {
            throw new InvalidArgumentException('Invalid Studio website colour.');
        }

        return $value;
    }

    /**
     * Never coerce arbitrary strings into numeric CSS declarations.
     *
     * @param   mixed  $value  Candidate value.
     *
     * @return  int|float  Finite JSON number with field-specific limits proven by the theme schema.
     *
     * @since   2.0.0
     */
    private static function number(mixed $value): int|float
    {
        if ((!is_int($value) && !is_float($value)) || !is_finite($value)) {
            throw new InvalidArgumentException('Invalid Studio website dimension.');
        }

        return $value;
    }

    /**
     * Bind flex alignment to Studio's closed logical directions.
     *
     * @param   mixed  $value  Candidate alignment.
     *
     * @return  string  Fixed alignment keyword.
     *
     * @since   2.0.0
     */
    private static function alignment(mixed $value): string
    {
        return match ($value) {
            'start' => 'start',
            'center' => 'center',
            'end' => 'end',
            default => throw new InvalidArgumentException('Invalid Studio website alignment.'),
        };
    }
}
