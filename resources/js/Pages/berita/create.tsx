import { useState } from 'react'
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

interface FormValues extends Record<string, string | File | null> {
    jenis: string;
    judul: string;
    isian: string;
    gambar: File | null;
}

const Create = () => {
    const [values, setValues] = useState<FormValues>({
        jenis: "",
        judul: "",
        isian: "",
        gambar: null,
    })

    const [previewImage, setPreviewImage] = useState<string | null>(null)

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

    function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0] || null;

        setValues(values => ({
            ...values,
            gambar: file,
        }))

        // Create preview
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                setPreviewImage(e.target?.result as string);
            };
            reader.readAsDataURL(file);
        } else {
            setPreviewImage(null);
        }
    }

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault()

        // Use FormData for file upload
        const formData = new FormData();
        formData.append('jenis', values.jenis);
        formData.append('judul', values.judul);
        formData.append('isian', values.isian);

        if (values.gambar) {
            formData.append('gambar', values.gambar);
        }

        router.post('/berita-latihan/store', formData)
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

                {/* Image Preview */}
                {previewImage && (
                    <Card className="mb-4">
                        <CardContent className="p-4">
                            <Label className="text-sm font-medium">Preview Gambar:</Label>
                            <img
                                src={previewImage}
                                alt="Preview"
                                className="mt-2 max-w-full h-40 object-cover rounded-md border"
                            />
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

                <Button type="submit" className='mt-4'>Kirimkan</Button>
            </form>
        </div>
    );
}

Create.layout = (page: React.ReactNode) => (
    <Layout>{page}</Layout>
)

export default Create