import { useState, useEffect } from 'react'
import { router } from '@inertiajs/react'
import Layout from './../../Layouts/Layout'
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Button } from '@/components/ui/button'
import { Card, CardContent } from "@/components/ui/card"
import { X } from "lucide-react"

interface Properti {
    id: number;
    jenis: string;
    judul: string;
    isian: string;
    publikasi: number;
    gambar: string | null;
    gambar_url: string | null;
}

interface EditProps {
    row: Properti;
}

interface FormValues extends Record<string, string | number | File | null | boolean> {
    jenis: string;
    judul: string;
    isian: string;
    publikasi: number;
    gambar: File | null;
    removeImage: boolean;
}

const Edit = ({ row }: EditProps) => {
    const [values, setValues] = useState<FormValues>({
        jenis: row.jenis,
        judul: row.judul,
        isian: row.isian,
        publikasi: row.publikasi,
        gambar: null,
        removeImage: false,
    })

    const [previewImage, setPreviewImage] = useState<string | null>(null)
    const [showExistingImage, setShowExistingImage] = useState<boolean>(!!row.gambar_url)

    useEffect(() => {
        if (row.gambar_url && !previewImage) {
            setPreviewImage(row.gambar_url)
        }
    }, [row.gambar_url, previewImage])

    function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
        const key = e.target.id;
        const value = e.target.value
        setValues(values => ({
            ...values,
            [key]: value,
        }))
    }

    function handleSelectChange(value: string) {
        setValues(values => ({
            ...values,
            jenis: value,
        }))
    }

    function handlePublikasiChange(value: number) {
        setValues(values => ({
            ...values,
            publikasi: value,
        }))
    }

    function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0] || null;

        setValues(values => ({
            ...values,
            gambar: file,
            removeImage: false,
        }))

        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                setPreviewImage(e.target?.result as string);
                setShowExistingImage(false);
            };
            reader.readAsDataURL(file);
        }
    }

    function handleRemoveImage() {
        setValues(values => ({
            ...values,
            gambar: null,
            removeImage: true,
        }))
        setPreviewImage(null)
        setShowExistingImage(false)

        const fileInput = document.getElementById('gambar') as HTMLInputElement;
        if (fileInput) {
            fileInput.value = '';
        }
    }

    function handleRestoreImage() {
        setValues(values => ({
            ...values,
            gambar: null,
            removeImage: false,
        }))
        setPreviewImage(row.gambar_url)
        setShowExistingImage(true)

        const fileInput = document.getElementById('gambar') as HTMLInputElement;
        if (fileInput) {
            fileInput.value = '';
        }
    }

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault()

        const formData = new FormData();
        formData.append('_method', 'PUT');
        formData.append('jenis', values.jenis);
        formData.append('judul', values.judul);
        formData.append('isian', values.isian);
        formData.append('publikasi', values.publikasi.toString());

        if (values.gambar) {
            formData.append('gambar', values.gambar);
        }

        if (values.removeImage) {
            formData.append('remove_image', '1');
        }

        router.post(`/berita-latihan/${row.id}`, formData)
    }

    return (
        <div className=''>
            <form onSubmit={handleSubmit}>
                <Label htmlFor="jenis">Jenis:</Label>
                <Select value={values.jenis} onValueChange={handleSelectChange}>
                    <SelectTrigger className="w-full mb-4">
                        <SelectValue placeholder="Silahkan Pilih" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="Pendidikan">Pendidikan</SelectItem>
                        <SelectItem value="Pengumuman">Pengumuman</SelectItem>
                    </SelectContent>
                </Select>

                <Label htmlFor="judul">Judul:</Label>
                <Input
                    id="judul"
                    value={values.judul}
                    onChange={handleChange}
                    className='mb-4'
                />

                <Label htmlFor="gambar">Gambar:</Label>
                <Input
                    id="gambar"
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className='mb-4'
                />

                {(previewImage || showExistingImage) && (
                    <Card className="mb-4">
                        <CardContent className="p-4">
                            <div className="flex justify-between items-start mb-2">
                                <Label className="text-sm font-medium">
                                    {showExistingImage ? 'Gambar Saat Ini:' : 'Preview Gambar Baru:'}
                                </Label>
                                <div className="flex gap-2">
                                    {showExistingImage && row.gambar_url && (
                                        <Button
                                            type="button"
                                            variant="destructive"
                                            size="sm"
                                            onClick={handleRemoveImage}
                                        >
                                            <X className="h-4 w-4 mr-1" />
                                            Hapus
                                        </Button>
                                    )}
                                    {!showExistingImage && row.gambar_url && (
                                        <Button
                                            type="button"
                                            variant="outline"
                                            size="sm"
                                            onClick={handleRestoreImage}
                                        >
                                            Kembalikan Gambar Lama
                                        </Button>
                                    )}
                                </div>
                            </div>
                            <img
                                src={previewImage || ''}
                                alt="Preview"
                                className="max-w-full h-40 object-cover rounded-md border"
                            />
                        </CardContent>
                    </Card>
                )}

                {!previewImage && !showExistingImage && row.gambar_url && (
                    <Card className="mb-4 border-dashed">
                        <CardContent className="p-4 text-center">
                            <Label className="text-sm text-muted-foreground">
                                Gambar akan dihapus
                            </Label>
                            <div className="mt-2">
                                <Button
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    onClick={handleRestoreImage}
                                >
                                    Kembalikan Gambar Lama
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                )}

                <Label htmlFor="isian">Isian:</Label>
                <Textarea
                    id="isian"
                    value={values.isian}
                    onChange={handleChange}
                    className='mb-4'
                />

                <Label htmlFor="jenis">Publikasi:</Label>
                <Select value={values.publikasi.toString()} onValueChange={(value) => {handlePublikasiChange(parseInt(value))}}>
                    <SelectTrigger className="w-full mb-4">
                        <SelectValue placeholder="Silahkan Pilih" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="1">Publikasi</SelectItem>
                        <SelectItem value="0">Draf</SelectItem>
                    </SelectContent>
                </Select>

                <div className="flex gap-2">
                    <Button type="submit" className='mt-4'>Update</Button>
                    <Button
                        type="button"
                        variant="outline"
                        className='mt-4'
                        onClick={() => router.get('/berita-latihan')}
                    >
                        Batal
                    </Button>
                </div>
            </form>
        </div>
    );
}

Edit.layout = (page: React.ReactNode) => (
    <Layout>{page}</Layout>
)

export default Edit