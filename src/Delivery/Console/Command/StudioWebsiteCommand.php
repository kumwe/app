<?php

declare(strict_types=1);

namespace Kumwe\App\Delivery\Console\Command;

use InvalidArgumentException;
use Kumwe\App\Delivery\Console\Command;
use Kumwe\App\Delivery\Console\Output;
use Kumwe\App\Studio\Application\Website\StudioWebsiteMachine;
use Throwable;

/**
 * Read and publish the public Studio design using the settings manager's site-bound credential.
 *
 * @since  2.0.0
 */
final readonly class StudioWebsiteCommand implements Command
{
    /**
     * Bind the shared design operations and token authorizer.
     *
     * @param  StudioWebsiteMachine  $website        Site-scoped Website design.
     * @param  ConsoleAuthorizer     $authorization  Authenticated machine actor.
     *
     * @since  2.0.0
     */
    public function __construct(private StudioWebsiteMachine $website, private ConsoleAuthorizer $authorization)
    {
    }

    /**
     * Name the standalone Studio Website command.
     *
     * @return  string  Operator command name.
     *
     * @since   2.0.0
     */
    public function name(): string
    {
        return 'studio-website';
    }

    /**
     * Describe the read and update actions in the console listing.
     *
     * @return  string  Localized settings command description key.
     *
     * @since   2.0.0
     */
    public function description(): string
    {
        return 'core.console.settings.description';
    }

    /**
     * Only a protected file may carry the potentially large profile, never process arguments.
     *
     * @param   list<string>  $arguments  Get or update action and validated command options.
     * @param   Output        $output     Console result sink.
     *
     * @return  int  Zero on success, one on refusal.
     *
     * @since   2.0.0
     */
    public function execute(array $arguments, Output $output): int
    {
        try {
            $action = array_shift($arguments) ?? 'get';
            $options = CommandInput::options($arguments);
            $context = $this->authorization->require($options, 'settings.manage');
            $result = match ($action) {
                'get' => $this->website->read($context),
                'update' => $this->website->update(
                    $context,
                    CommandInput::protectedJsonDocument(CommandInput::required($options, 'argument-file')),
                ),
                default => throw new InvalidArgumentException('Website action must be get or update.'),
            };
            $output->line(CommandInput::render($result));
            return 0;
        } catch (Throwable $exception) {
            $output->error($exception->getMessage());
            return 1;
        }
    }
}
