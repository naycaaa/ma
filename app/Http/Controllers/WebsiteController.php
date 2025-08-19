<?php

namespace App\Http\Controllers;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class WebsiteController extends Controller
{
    public function formSiswa ()
    {
        return view('formSiswaView');
    }
    public function ubahSiswa($id) 
    {
        $data =  DB::table('siswa')->where('id', $id)->first();
        return view('ubahSiswaView',[
            'rows' => $data,
            'nama'=> 'Ubah Siswa Prodistik'
        ]);
    }
    public function hapusSiswa($id) 
    {
        DB::table('siswa')->where('id', $id)->delete();
        return redirect()->to('/tabel-siswa');
    
    }
    public function lihatSiswa($id) 
    {
        $row =  DB::table('siswa')->where('id', $id)->first();
        return view('lihatSiswaView',[ 'row' => $row]);
    }
    public function perbaruiSiswa(Request $request, $id)
    {
        DB::table('siswa')->where ('id', $id)->update([
            'nama'=>$request->nama,
            'jurusan'=>$request->jurusan,
            'kelas'=>$request->kelas,
        ]);
        return redirect()->to('/tabel-siswa');   
    }
    public function submitSiswa(Request $request) 
    {
        DB::table('siswa')
        ->insert([
            'nama'=>$request->nama,
            'jurusan'=>$request->jurusan,
            'kelas'=>$request->kelas,
        ]);
        return redirect()->to('/tabel-siswa');
    }
    public function tabelSiswa ()
    {
        $data = DB::table('siswa')->get();
        return view('tabelSiswaView',[
            'rows' => $data, 
            'nama' => ' Siswa Prodistik']);
    }
     public function kontak ()
    {
        return Inertia::render('Kontak');
    }
     public function tentang ()
    {
        return Inertia::render('Tentang');
    }
    public function materi ()
    {
        return Inertia::render('Materi');
    }
   public function kuis()
    {
        return Inertia::render('Kuis');
    }
   public function home()
    {
        return Inertia::render('Home');
    } 
    public function profil()
    {
        return Inertia::render('Profil');
    } 
    public function letter()
    {
        return Inertia::render('Profil');
    }
   
}

    

