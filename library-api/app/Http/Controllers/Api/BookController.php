<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Book;
use Illuminate\Http\Request;

class BookController extends Controller
{
    // GET /api/books — all books visible, but flagged if owned by current user
    public function index(Request $request)
    {
        $books = Book::with(['author', 'category', 'user'])
            ->when($request->search, fn($q) =>
                $q->search($request->search))
            ->when($request->status, fn($q) =>
                $q->where('status', $request->status))
            ->when($request->category_id, fn($q) =>
                $q->where('category_id', $request->category_id))
            ->orderBy('created_at', 'desc')
            ->get()
            ->map(function ($book) use ($request) {
                $book->is_owner = $book->user_id === $request->user()->id;
                return $book;
            });

        return response()->json($books);
    }

    // POST /api/books
    public function store(Request $request)
    {
        $data = $request->validate([
            'title'          => 'required|string|max:255',
            'author_id'      => 'nullable|exists:authors,id',
            'category_id'    => 'nullable|exists:categories,id',
            'isbn'           => 'nullable|string|max:20',
            'description'    => 'nullable|string',
            'year_published' => 'nullable|integer|min:1000|max:2100',
            'status'         => 'nullable|in:available,borrowed,reserved,lost',
            'total_copies'   => 'nullable|integer|min:1',
        ]);

        if (empty($data['author_id']) && $request->filled('author')) {
            $author = \App\Models\Author::firstOrCreate(
                ['name' => $request->author]
            );
            $data['author_id'] = $author->id;
        }

        if (empty($data['category_id']) && $request->filled('genre')) {
            $category = \App\Models\Category::firstOrCreate(
                ['name' => $request->genre]
            );
            $data['category_id'] = $category->id;
        }

        $data['user_id']          = $request->user()->id;
        $data['available_copies'] = $data['total_copies'] ?? 1;

        $book = Book::create($data);

        return response()->json($book->load('author', 'category'), 201);
    }

    // GET /api/books/{id}
    public function show(Request $request, Book $book)
    {
        $book->is_owner = $book->user_id === $request->user()->id;
        return response()->json($book->load('author', 'category'));
    }

    // PUT /api/books/{id} — only owner can edit
    public function update(Request $request, Book $book)
    {
        if ($book->user_id !== $request->user()->id) {
            return response()->json([
                'message' => 'You can only edit books you added.'
            ], 403);
        }

        $data = $request->validate([
            'title'          => 'sometimes|required|string|max:255',
            'author_id'      => 'nullable|exists:authors,id',
            'category_id'    => 'nullable|exists:categories,id',
            'isbn'           => 'nullable|string|max:20',
            'description'    => 'nullable|string',
            'year_published' => 'nullable|integer|min:1000|max:2100',
            'status'         => 'nullable|in:available,borrowed,reserved,lost',
        ]);

        if (empty($data['author_id']) && $request->filled('author')) {
            $author = \App\Models\Author::firstOrCreate(
                ['name' => $request->author]
            );
            $data['author_id'] = $author->id;
        }

        if (empty($data['category_id']) && $request->filled('genre')) {
            $category = \App\Models\Category::firstOrCreate(
                ['name' => $request->genre]
            );
            $data['category_id'] = $category->id;
        }

        $book->update($data);

        return response()->json($book->load('author', 'category'));
    }

    // DELETE /api/books/{id} — only owner can delete
    public function destroy(Request $request, Book $book)
    {
        if ($book->user_id !== $request->user()->id) {
            return response()->json([
                'message' => 'You can only delete books you added.'
            ], 403);
        }

        $book->delete();

        return response()->json(['message' => 'Book deleted successfully.']);
    }

    // GET /api/books/stats
    public function stats()
    {
        return response()->json([
            'total'     => Book::count(),
            'available' => Book::where('status', 'available')->count(),
            'borrowed'  => Book::where('status', 'borrowed')->count(),
            'reserved'  => Book::where('status', 'reserved')->count(),
        ]);
    }
}