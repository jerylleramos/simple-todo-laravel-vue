<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use App\Models\User;

class CategorySeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        // 1. Get the first user ID, or create a temporary one if the users table is empty.
        $user = User::first();

        // If no user exists, we need to handle the foreign key constraint.
        // For a real app, you should ensure a user exists first (e.g., run the UserSeeder).
        if (!$user) {
            $this->command->warn('No users found. Creating a temporary user to satisfy the foreign key constraint.');
            $user = User::factory()->create([
                'name' => 'Seeder User',
                'email' => 'seeder@example.com',
            ]);
        }

        $userId = $user->id;

        // 2. Define the default categories with Tailwind-inspired colors
        $categories = [
            ['name' => 'Personal', 'color' => '#EF4444', 'user_id' => $userId], // Red-500
            ['name' => 'Work', 'color' => '#3B82F6', 'user_id' => $userId], // Blue-500 (your default)
            ['name' => 'Groceries', 'color' => '#10B981', 'user_id' => $userId], // Green-500
            ['name' => 'Finance', 'color' => '#F59E0B', 'user_id' => $userId], // Amber-500
            ['name' => 'Health', 'color' => '#A855F7', 'user_id' => $userId], // Purple-500
        ];

        // 3. Insert the categories into the database
        // Using DB::table('categories')->insert() is faster for mass insertion.
        DB::table('categories')->insert(
            array_map(function ($category) {
                return array_merge($category, [
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);
            }, $categories)
        );

        $this->command->info('Categories seeded successfully.');
    }
}
