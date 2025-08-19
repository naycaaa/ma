<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class BeritaLatihan extends Model
{
    protected $table = 'berita_latihan';
    protected $fillable = [
        'jenis',
        'judul',
        'isian',
        'publikasi',
        'user_id',
        'gambar'
    ];
    protected $cast = [
        'created_at' => 'timestamp',
        'updated_at' => 'timestamp',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class, 'user_id');
    }
}