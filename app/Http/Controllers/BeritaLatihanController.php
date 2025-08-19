<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;

class BeritaLatihanController extends Controller
{
    public function home(Request $request)
    {
        $query = \App\Models\BeritaLatihan::with(['user'])->where('publikasi', 1)->newQuery();
        if ($request->has('search')) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('judul', 'like', '%' . $search . '%')
                  ->orWhere('isian', 'like', '%' . $search . '%');
            });
        }
        $rows = $query->orderBy('created_at', 'desc')->get();
        return Inertia::render('Home', [
            'rows' => $rows
        ]);
    }

    public function index()
    {
        $query = \App\Models\BeritaLatihan::with(['user'])->newQuery();
        if (request()->has('search')) {
            $search = request()->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('judul', 'like', '%' . $search . '%')
                  ->orWhere('isian', 'like', '%' . $search . '%');
            });
        }
        $rows = $query->orderBy('created_at', 'desc')->get();

        return Inertia::render('berita/index', [
            'rows' => $rows,
            'pesan' => 'Ini dari Controller',
            'nama' => 'MA ZAHA 1 Genggong',
            'nilai' => 120,
            'identitas' => [
                [
                    'nama' => 'Joko',
                    'jurusan' => 'IPA'
                ],
                [
                    'nama' => 'Dila',
                    'jurusan' => 'IPA'
                ],
                [
                    'nama' => 'Desi',
                    'jurusan' => 'IPS'
                ],
            ]
        ]);
    }

    public function create()
    {
        return Inertia::render('berita/create');
    }

    public function store(Request $request)
    {
        $validasi = $request->validate([
            'jenis' => 'required|string|in:Pendidikan,Pengumuman',
            'judul' => 'required|string|max:255',
            'isian' => 'required|string',
            'gambar' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048'
        ]);

        if ($request->hasFile('gambar')) {
            $file = $request->file('gambar');
            $fileName = time() . '_' . Str::random(10) . '.' . $file->getClientOriginalExtension();
            $validasi['gambar'] = $file->storeAs('berita', $fileName, 'public');
        }

        $validasi['publikasi'] = 1;
        $validasi['user_id'] = $request->user()->id;

        \App\Models\BeritaLatihan::create($validasi);

        return to_route('berita-latihan.index');
    }

    public function edit($id)
    {
        $row = \App\Models\BeritaLatihan::findOrFail($id);
        return Inertia::render('berita/update', [
            'row' => $row
        ]);
    }

    public function update(Request $request, $id)
    {
        $beritaLatihan = \App\Models\BeritaLatihan::findOrFail($id);
        
        $validated = $request->validate([
            'jenis' => 'required|string|in:Pendidikan,Pengumuman',
            'judul' => 'required|string|max:255',
            'isian' => 'required|string',
            'gambar' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
            'remove_image' => 'nullable|string',
            'publikasi' => 'required',
        ]);

        $data = [
            'jenis' => $validated['jenis'],
            'judul' => $validated['judul'],
            'isian' => $validated['isian'],
            'publikasi' => $validated['publikasi'],
        ];
if ($request->filled('remove_image') && $request->remove_image === '1') {
            if ($beritaLatihan->gambar) {
                Storage::disk('public')->delete($beritaLatihan->gambar);
            }
            $data['gambar'] = null;
        }
        
        elseif ($request->hasFile('gambar')) {
            
            if ($beritaLatihan->gambar) {
                Storage::disk('public')->delete($beritaLatihan->gambar);
            }

            $file = $request->file('gambar');
            $fileName = time() . '_' . Str::random(10) . '.' . $file->getClientOriginalExtension();
            $data['gambar'] = $file->storeAs('berita', $fileName, 'public');
        }

        $beritaLatihan->update($data);

        return redirect()->route('berita-latihan.index')->with('success', 'Berita berhasil diupdate!');
    }

    public function destroy($id)
    {
        $berita = \App\Models\BeritaLatihan::findOrFail($id);
        $berita->delete();

        if ($berita->gambar) {
            Storage::disk('public')->delete($berita->gambar);
        }

        return to_route('berita-latihan.index');
    }

    public function show($id)
    {
        $row = \App\Models\BeritaLatihan::with(['user'])->findOrFail($id);
        return Inertia::render('berita/show', [
            'row' => $row
        ]);
    }
}