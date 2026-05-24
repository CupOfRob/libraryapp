<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Book extends Model
{
    use SoftDeletes;

    protected $fillable = [
        'user_id', 'title', 'isbn', 'author_id', 'category_id',
        'description', 'cover_image', 'year_published',
        'total_copies', 'available_copies', 'status', 'rating',
    ];

    protected $casts = [
        'year_published'   => 'integer',
        'total_copies'     => 'integer',
        'available_copies' => 'integer',
        'rating'           => 'float',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function author()
    {
        return $this->belongsTo(Author::class);
    }

    public function category()
    {
        return $this->belongsTo(Category::class);
    }

    public function scopeSearch($query, $term)
    {
        return $query->where(function ($q) use ($term) {
            $q->where('title', 'LIKE', "%{$term}%")
              ->orWhereHas('author', fn($a) =>
                  $a->where('name', 'LIKE', "%{$term}%"))
              ->orWhere('isbn', 'LIKE', "%{$term}%");
        });
    }
}