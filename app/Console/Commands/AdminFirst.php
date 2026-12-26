<?php

namespace App\Console\Commands;

use App\Models\User;
use Illuminate\Console\Command;

class AdminFirst extends Command
{
    protected $signature = 'admin:first';

    protected $description = 'Create the first admin from ADMIN_EMAIL and ADMIN_PASSWORD when there is no account yet';

    public function handle(): int
    {
        if (User::query()->exists()) {
            return self::SUCCESS;
        }

        $email = strtolower(trim((string) getenv('ADMIN_EMAIL')));
        $password = (string) getenv('ADMIN_PASSWORD');
        if (! filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($password) < 10) {
            $this->error('Set ADMIN_EMAIL and ADMIN_PASSWORD (at least 10 characters), then start again.');

            return self::FAILURE;
        }

        User::create(['name' => 'Hasnain Lift Admin', 'email' => $email, 'password' => $password]);
        $this->info('First admin account created.');

        return self::SUCCESS;
    }
}
