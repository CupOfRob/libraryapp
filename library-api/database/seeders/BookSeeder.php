<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Book;

class BookSeeder extends Seeder
{
    public function run(): void
    {
        $books = [
            [
                'title'          => 'The Great Gatsby',
                'author_id'      => 1,
                'category_id'    => 1,
                'isbn'           => '9780743273565',
                'year_published' => 1925,
                'status'         => 'available',
                'description'    => 'A 1925 novel by American writer F. Scott Fitzgerald. Set in the Jazz Age on Long Island, the novel depicts narrator Nick Carraway\'s interactions with mysterious millionaire Jay Gatsby.',
            ],
            [
                'title'          => 'To Kill a Mockingbird',
                'author_id'      => 2,
                'category_id'    => 1,
                'isbn'           => '9780061935466',
                'year_published' => 1960,
                'status'         => 'borrowed',
                'description'    => 'A novel by Harper Lee published in 1960. It was immediately successful, winning the Pulitzer Prize, and has become a classic of modern American literature.',
            ],
            [
                'title'          => '1984',
                'author_id'      => 3,
                'category_id'    => 2,
                'isbn'           => '9780451524935',
                'year_published' => 1949,
                'status'         => 'available',
                'description'    => 'A dystopian social science fiction novel by English novelist George Orwell. It was published on 8 June 1949 by Secker & Warburg as Orwell\'s ninth and final book.',
            ],
            [
                'title'          => 'Brave New World',
                'author_id'      => 4,
                'category_id'    => 2,
                'isbn'           => '9780060850524',
                'year_published' => 1932,
                'status'         => 'available',
                'description'    => 'A dystopian social science fiction novel by English author Aldous Huxley, written in 1931 and published in 1932.',
            ],
            [
                'title'          => 'The Hobbit',
                'author_id'      => 5,
                'category_id'    => 3,
                'isbn'           => '9780547928227',
                'year_published' => 1937,
                'status'         => 'borrowed',
                'description'    => 'A children\'s fantasy novel by English author J. R. R. Tolkien. It was published on 21 September 1937 to wide critical acclaim.',
            ],
            [
                'title'          => 'Pride and Prejudice',
                'author_id'      => 6,
                'category_id'    => 5,
                'isbn'           => '9780141439518',
                'year_published' => 1813,
                'status'         => 'available',
                'description'    => 'A romantic novel of manners written by Jane Austen in 1813. The novel follows the character development of Elizabeth Bennet.',
            ],
            [
                'title'          => 'The Old Man and the Sea',
                'author_id'      => 7,
                'category_id'    => 1,
                'isbn'           => '9780684801223',
                'year_published' => 1952,
                'status'         => 'available',
                'description'    => 'A short novel written by the American author Ernest Hemingway in 1951 in Cuba, and published in 1952.',
            ],
            [
                'title'          => 'One Hundred Years of Solitude',
                'author_id'      => 8,
                'category_id'    => 1,
                'isbn'           => '9780060883287',
                'year_published' => 1967,
                'status'         => 'reserved',
                'description'    => 'A landmark 1967 novel by Colombian author Gabriel García Márquez that tells the multi-generational story of the Buendía family.',
            ],
        ];

        foreach ($books as $book) {
            Book::create($book);
        }
    }
}