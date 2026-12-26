<?php

namespace App\Console\Commands;

use App\Models\User;
use Illuminate\Console\Command;
use Illuminate\Support\Str;

class AdminCreate extends Command
{
    protected $signature = 'admin:create {email=hasnainlift.bd@gmail.com} {--password= : Leave empty to generate a random password} {--name=Hasnain Lift Admin}';

    protected $description = 'Create or update an admin account for the website admin panel';

    public function handle(): int
    {
        $email = strtolower($this->argument('email'));
        $generated = ! $this->option('password');
        $password = $this->option('password') ?: Str::password(16, symbols: false);

        User::updateOrCreate(
            ['email' => $email],
            ['name' => $this->option('name'), 'password' => $password]
        );

        $this->info("Admin account ready: {$email}");
        if ($generated) {
            $this->line("Generated password: {$password}");
            $this->line('Save it somewhere safe, then change it from Admin > Account.');
        }

        return self::SUCCESS;
    }
}
