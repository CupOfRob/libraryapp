<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Category;

class CategorySeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            ['name' => 'Classic Literature', 'color' => '#3B82F6'],
            ['name' => 'Science Fiction',    'color' => '#8B5CF6'],
            ['name' => 'Fantasy',            'color' => '#10B981'],
            ['name' => 'Mystery',            'color' => '#F59E0B'],
            ['name' => 'Romance',            'color' => '#EF4444'],
            ['name' => 'Non-Fiction',        'color' => '#6B7280'],
        ];

        foreach ($categories as $category) {
            Category::create($category);
        }
    }
}