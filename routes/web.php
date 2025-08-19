<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

//Route::get('/', function () {
//    return Inertia::render('Welcome', [
//        'canLogin' => Route::has('login'),
//        'canRegister' => Route::has('register'),
//        'laravelVersion' => Application::VERSION,
//        'phpVersion' => PHP_VERSION,
//    ]);
//});
Route::get('/coba',  function(){
    echo 1 + 1;
});
Route::get('/',[App\Http\Controllers\HalamanController::class,'depan']);
Route::get('/halaman1',[App\Http\Controllers\HalamanController::class,'halaman1']);
Route::get('/halaman2',[App\Http\Controllers\HalamanController::class,'halaman2']);
Route::get('/halaman3',[App\Http\Controllers\HalamanController::class,'halaman3']);
Route::get('/halaman4',[App\Http\Controllers\HalamanController::class,'halaman4']);
Route::get('/halaman5',[App\Http\Controllers\HalamanController::class,'halaman5']);
Route::get('halaman6',[App\Http\Controllers\HalamanController::class,'halaman6']);
Route::get('halaman7',[App\Http\Controllers\HalamanController::class,'halaman7']);
Route::get('halaman8',[App\Http\Controllers\HalamanController::class,'halaman8']);
Route::get('halaman9',[App\Http\Controllers\HalamanController::class,'halaman9']);
Route::get('halaman10',[App\Http\Controllers\HalamanController::class,'halaman10']);


Route::get('/siswa',[App\Http\Controllers\WebsiteController::class,'formSiswa']);
Route::post('/submit-siswa',[App\Http\Controllers\WebsiteController::class,'submitSiswa']); 
Route::get('/tabel-siswa',[App\Http\Controllers\WebsiteController::class,'tabelSiswa']);
Route::get('/ubah-siswa/{id}',[App\Http\Controllers\WebsiteController::class,'ubahSiswa']);
Route::put('/perbarui-siswa/{id}',[App\Http\Controllers\WebsiteController::class,'perbaruiSiswa']);
Route::delete('/hapus-siswa/{id}',[App\Http\Controllers\WebsiteController::class,'hapusSiswa']);
Route::get('/lihat-siswa/{id}',[App\Http\Controllers\WebsiteController::class,'lihatSiswa']);

Route::get('/home', [
    App\Http\Controllers\BeritaLatihanController::class, 'home'
])->name('home');

Route::get('/berita-latihan', [
    App\Http\Controllers\BeritaLatihanController::class, 'index'
])->middleware('auth')->name('berita-latihan.index');

Route::get('/berita-latihan/create', [
    App\Http\Controllers\BeritaLatihanController::class, 'create'
])->middleware('auth')->name('berita-latihan.create');

Route::post('/berita-latihan/store', [
    App\Http\Controllers\BeritaLatihanController::class, 'store'
])->middleware('auth')->name('berita-latihan.store');

Route::get('/berita-latihan/{id}/edit', [
    App\Http\Controllers\BeritaLatihanController::class, 'edit'
])->middleware('auth')->name('berita-latihan.edit');

Route::put('/berita-latihan/{id}', [
    App\Http\Controllers\BeritaLatihanController::class, 'update'
])->middleware('auth')->name('berita-latihan.update');

Route::delete('/berita-latihan/{id}', [
    App\Http\Controllers\BeritaLatihanController::class, 'destroy'
])->middleware('auth')->name('berita-latihan.destroy');

Route::get('/kontak', [
    App\Http\Controllers\WebsiteController::class, 'kontak'
]);

Route::get('/tentang', [
    App\Http\Controllers\WebsiteController::class, 'tentang'
]);

Route::get('/dashboard', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::get('/skor', function () {
    return Inertia::render('Skor');
})->middleware(['auth', 'verified'])->name('skor');

Route::get('/kuis', function () {
    return Inertia::render('Kuis');
})->middleware(['auth', 'verified'])->name('kuis');


Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');



Route::get('/login', function () {
    return Inertia::render('Auth/Login');
})->name('login');


Route::post('/login', function (Request $request) {
    $credentials = $request->only('email');

    if (Auth::attempt($credentials, $request->boolean('remember'))) {
        $request->session()->regenerate();
        return redirect()->intended('/dashboard');
    }

    return back()->withErrors([
        'email' => 'Email atau password salah',
    ]);
});

Route::get('/letter', [
    App\Http\Controllers\WebsiteController::class, 'letter'
]);

Route::get('/materi', [
    App\Http\Controllers\WebsiteController::class, 'materi'
]);

Route::get('/kuis', [
    App\Http\Controllers\WebsiteController::class, 'kuis'
]);

Route::get('/profil', [
    App\Http\Controllers\WebsiteController::class, 'profil'
]);

Route::get('/logout', function() {
    auth()->logout();
});

});

require __DIR__.'/auth.php';
/*
methode: post: tambah data
        put = ubah data
        get = mendapatkan data
        delete = hapus data
*/

