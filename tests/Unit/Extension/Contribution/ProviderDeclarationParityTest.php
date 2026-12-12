<?php

declare(strict_types=1);

namespace Kumwe\App\Tests\Unit\Extension\Contribution;

use InvalidArgumentException;
use Kumwe\App\BusinessRecord\Domain\MoneyRateProviderDefinition;
use Kumwe\App\Extension\Contribution\UnitConversionProviderDefinition;
use PHPUnit\Framework\Attributes\CoversClass;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;

/**
 * Keep the two local declaration paths aligned until Conversion Extension adoption.
 *
 * @since  2.0.0
 */
#[CoversClass(MoneyRateProviderDefinition::class)]
#[CoversClass(UnitConversionProviderDefinition::class)]
final class ProviderDeclarationParityTest extends TestCase
{
    /**
     * Refuse malformed claims before normalization can discard keys or coerce their values.
     *
     * @param   string        $field     The declaration list supplied by the provider.
     * @param   array<mixed>  $values    Invalid claim.
     * @param   bool          $manifest  Decode the declaration instead of constructing it directly.
     *
     * @return  void
     *
     * @since   2.0.0
     */
    #[DataProvider('invalidClaims')]
    public function testInvalidClaimsAreRefusedAtEitherEntryPoint(string $field, array $values, bool $manifest): void
    {
        $type = $field === 'units' ? UnitConversionProviderDefinition::class : MoneyRateProviderDefinition::class;

        $this->expectException(InvalidArgumentException::class);
        if ($manifest) {
            $type::fromArray(['provider_id' => 'acme.provider', $field => $values, 'priority' => 0]);
        } else {
            new $type('acme.provider', $values);
        }
    }

    /**
     * Exercise both declaration paths with valid identifiers under invalid keys and with non-text values.
     *
     * @return  iterable<string, array{string, array<mixed>, bool}>  Inputs by field and entry point.
     *
     * @since   2.0.0
     */
    public static function invalidClaims(): iterable
    {
        foreach (['currencies' => 'NAD', 'units' => 'case'] as $field => $value) {
            foreach (['constructor' => false, 'manifest' => true] as $path => $manifest) {
                yield "$field $path keyed" => [$field, ['first' => $value], $manifest];
                yield "$field $path sparse" => [$field, [1 => $value], $manifest];
                yield "$field $path non-string" => [$field, [$value, 12], $manifest];
            }
        }
    }
}
