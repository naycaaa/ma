<h1>Form Siswa</h1>
<form  method="post" action="/submit-siswa">
    @csrf
    <label >Nama Lengkap</label>
    <input type="text" name="nama"required/> 
    <label >Jurusan</label>
    <input type="text" name="jurusan"required/>
    <label >Kelas</label>
    <input type="text" name="kelas"required/>
    <button type="submit">Kirimkan</button>
</form>