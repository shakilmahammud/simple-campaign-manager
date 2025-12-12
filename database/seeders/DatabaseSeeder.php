<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Contact;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;


    public function run(): void
    {
        User::factory()->create([
            'name' => 'Demo User',
            'email' => 'shakil@admin.com',
            'password' => bcrypt('password'),
        ]);

       Contact::factory(50)->create();
    }
}
