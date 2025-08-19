<h1>{{ $nama }}</h1>
<form  method="post" action="/perbarui-siswa/{{ $rows->id}}">
    @csrf
    @method('PUT')
    <label >Nama Lengkap</label>
    <input type="text" name="nama" value ="{{ $rows->nama}}" required/> 
    <label >Jurusan</label>
    <input type="text" name="jurusan" value ="{{ $rows->jurusan}}" required/>
    <label >Kelas</label>
    <input type="text" name="kelas" value ="{{ $rows->kelas}}" required/>
    <button type="submit">Perbarui</button>
</form>