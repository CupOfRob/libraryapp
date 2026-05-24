<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Author;

class AuthorSeeder extends Seeder
{
    public function run(): void
    {
        $authors = [
            ['name' => 'F. Scott Fitzgerald', 'nationality' => 'American'],
            ['name' => 'Harper Lee',           'nationality' => 'American'],
            ['name' => 'George Orwell',        'nationality' => 'British'],
            ['name' => 'Aldous Huxley',        'nationality' => 'British'],
            ['name' => 'J.R.R. Tolkien',       'nationality' => 'British'],
            ['name' => 'Jane Austen',          'nationality' => 'British'],
            ['name' => 'Ernest Hemingway',     'nationality' => 'American'],
            ['name' => 'Gabriel Garcia Marquez','nationality' => 'Colombian'],
        ];

        foreach ($authors as $author) {
            Author::create($author);
        }
    }
}