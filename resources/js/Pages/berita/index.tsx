import { router } from '@inertiajs/react'
import Layout from './../../Layouts/Layout'
import { Button } from '@/components/ui/button';
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Link } from '@inertiajs/react';
import { Badge } from '@/Components/ui/badge';
import { Input } from '@/Components/ui/input';

interface Properti {
    rows: {
        id: number;
        jenis: string;
        judul: string;
        isian: string;
        publikasi: number;
        user: {
            name: string;
            email: string;
        };
        created_at: string;
        updated_at: string;
    }[];
    pesan: string;
    nama: string;
    nilai: number;
    identitas: {
        nama: string;
        jurusan: string;
    }[];
}

const Index = ({ rows, pesan, nama, identitas }: Properti) => {

    const handleDelete = (id: number) => {
        if (confirm("Apakah Anda yakin ingin menghapus berita ini?")) {
            router.delete(`/berita-latihan/${id}`, {
                onSuccess: () => {
                    alert("Berita berhasil dihapus.");
                },
                onError: () => {
                    alert("Gagal menghapus berita.");
                }
            });
        }
    }

    const formatDate = (dateString: string) => {
        const options: Intl.DateTimeFormatOptions = {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            hour12: false,
        };
        return new Date(dateString).toLocaleDateString('id-ID', options);
    }

    return (
        <div>
            <div className='mb-4 flex justify-between items-center'>
                <Link href="/berita-latihan/create">
                    <Button className='mb-4'>Tambah Berita</Button>
                </Link>
                <Input 
                    type="text"
                    placeholder="Cari Berita..."
                    className='mb-4 w-full max-w-md'
                    onChange={(e) => {
                        const query = e.target.value.toLowerCase();
                        router.get('/berita-latihan', { search: query }, { preserveState: true });
                    }}/>
            </div>
            <div className='border rounded-lg bg-white'>
                <Table>
                    <TableCaption>Jumlah Data: {rows.length}</TableCaption>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Judul</TableHead>
                            <TableHead>Publikasi</TableHead>
                            <TableHead>Aksi</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {rows.map((item) => (
                            <TableRow key={item.id}>
                                <TableCell>
                                    <p><strong>{item.judul}</strong></p>
                                    <p>Jenis: {item.jenis}</p>
                                    Oleh: {item.user.name}
                                </TableCell>
                                <TableCell>
                                    <p>Publikasi: {formatDate(item.updated_at)}</p>
                                    Status: {" "} 
                                    {item.publikasi == 1 
                                        ? <Badge>Publikasi</Badge> 
                                        : <Badge variant="destructive">Draf</Badge>
                                    }
                                </TableCell>
                                <TableCell className='flex space-x-1'>
                                    <Link href={`/berita-latihan/${item.id}/edit`}>
                                        <Button size="sm" className='mr-2'>Edit</Button>
                                    </Link>
                                    <Link href={`/berita-latihan/${item.id}`}>
                                        <Button 
                                        size="sm" 
                                        variant="destructive"
                                        onClick={(e) => {
                                            e.preventDefault();
                                            handleDelete(item.id);
                                        }}
                                        >
                                            Hapus
                                        </Button>
                                    </Link>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
}

Index.layout = (page: React.ReactNode) => (
    <Layout>{page}</Layout>
)
export default Index