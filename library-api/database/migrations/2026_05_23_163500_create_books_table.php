<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('books', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->string('isbn', 20)->unique()->nullable();
            $table->foreignId('author_id')->constrained()->onDelete('restrict');
            $table->foreignId('category_id')->nullable()->constrained()->onDelete('set null');
            $table->text('description')->nullable();
            $table->string('cover_image')->nullable();
            $table->unsignedSmallInteger('year_published')->nullable();
            $table->integer('total_copies')->default(1);
            $table->integer('available_copies')->default(1);
            $table->enum('status', ['available', 'borrowed', 'reserved', 'lost'])
                  ->default('available');
            $table->decimal('rating', 2, 1)->default(0.0);
            $table->timestamps();
            $table->softDeletes();

            $table->index(['title', 'status']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('books');
    }
};