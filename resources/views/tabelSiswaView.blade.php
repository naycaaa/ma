<h1></h1>
<table border="2">
    <thead>
        <tr>
            <th>Nama Lengkap</th>
            <th>Jurusan</th>
            <th>Kelas</th>
        </tr>
    </thead>
    <tbody>
        @if ($rows)
            @foreach ($rows as $row)
                <tr>
                    <td>{!! $row->nama!!}</td>
                    <td>{!! $row->jurusan!!}</td>
                    <td>{!! $row->kelas!!}</td>
                    <td>
                        <a href="/ubah-siswa/{{ $row->id}}">Ubah</a>
                        <a href="/lihat-siswa/{{ $row->id}}">Lihat</a>
                        <form method="post" action="/hapus-siswa/{{$row->id}}"class="formHapusSiswa">
                            @csrf
                            @method('DELETE')
                            <button type="submit">Hapus</button>
                        </form>
                    </td>
                </tr>
                    @endforeach
                @endif
    </tbody>
</table>
<a href="/siswa">Tambah Baru</a>
<script>
    document.addEventListener('DOMContentLoaded', function() {
        const hapusSiswa = document.querySelectorAll('.formHapusSiswa');
        hapusSiswa.forEach(element=> {
            element.addEventListener('submit', function(e) {
                e.preventDefault();
                if(confirm('Yakin akan menghapus data terpilih?')) {
                    this.submit();
                }
            });
        });
    });
</script>