<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

class HalamanController extends Controller
{
    public function depan(Request $request)
    {
        return Inertia::render('Depan', []);
    }

    public function halaman1(Request $request) 
    {
        echo'Halaman 1';
    }
    public function halaman2(Request $request) 
    {
        $siswa = ['"Isa"','ifa','fara'];
        echo $siswa[0];
    }
    public function halaman3(Request $request) 
    {
        $siswa = ["nama"=> "joko",'alamat'=>'pajarakan'];
         echo $siswa['alamat'];
    }
    public function halaman4(Request $request) 
    {
        echo '<h1 style=\'color:blue;\'>PRODISTIK MA ZAHA</h1>';
    }
    public function halaman5(Request $request) 
    {
        for($i = 1; $i <= 100; $i++) { //for
            echo $i.'<br>';
        }
    }
    public function halaman6(Request $request) 
    {
            $siswa ='joko';
        if($siswa == 'desi'){
            echo 'bukan joko';
        }else{
            echo'Benar,joko';
    }
    }
    public function halaman7(Request $request) 
    {
        $siswa = [
            ["nama"=> "nayla"],
            ["nama"=> "nabil"],
            ["nama"=> "ayla"],
        ];
        echo$siswa[2]["nama"];
    }
    public function halaman8(Request $request) 
    {
        $nilai ='100';
    if($nilai >= 90){
        echo 'A';
    }elseif  ($nilai >= 80){
        echo'B';
    }elseif  ($nilai >= 70){
        echo'C';
    }elseif  ($nilai >= 60){
        echo'D';
    }elseif($nilai < 60) {
        echo'E';
    }else{
        echo'Maaf nilai yang anda masukkan salah';
    }
    }
    public function halaman9(Request $request) 
    {
        for ($x = 1; $x <= 20; $x++) {    //tugas 2
            if ($x % 2 == 0) {
                echo " $x <br>";
            };
          };
    }
    public function halaman10(Request $request) 
    {
        $a = 8; 
        $b = 3; 
        echo  "$a + $b = ". ($a + $b) . "<br>"; 
        //echo  "$a - $b = " . ($a - $b) . "<br>"; 
        //echo  "$a * $b = ". ($a * $b) . "<br>"; 
        //echo  "$a / $b = " . ($a / $b) . "<br>"; 
        //echo  "$a % $b = " . ($a % $b) . "<br>"; 
    }
 }

    