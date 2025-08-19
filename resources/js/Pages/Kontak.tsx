import React, { useState } from 'react';
import { Head } from '@inertiajs/react';
import { Button } from '@/components/ui/button';

const Kontak: React.FC = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <>
      <Head title="Kontak Kami" />
      <div className="min-h-screen bg-gradient-to-br from-sky-400 to-teal-400 flex flex-col items-center justify-center px-4 py-10">
        <div className="text-center mb-6 animate-bounce">
          <div className="text-5xl">💌</div>
          <h1 className="text-4xl font-bold text-white mt-2 drop-shadow-lg">
            Kirim Pesan untuk Kami!
          </h1>
          <p className="text-white text-lg mt-2 px-4 font-medium">
            Orang tua atau guru kamu bisa menghubungi kami dengan mudah. Yuk, kirim pesan! 📩
          </p>
        </div>

        {submitted && (
          <div className="bg-green-100 text-green-700 font-semibold rounded-xl p-4 mb-4 shadow-md text-center w-full max-w-md animate-pulse">
            ✅ Pesan kamu sudah terkirim! Terima kasih 🐣
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-3xl shadow-2xl p-6 w-full max-w-md space-y-4 border-4 border-yellow-100"
        >
          <input
            type="text"
            name="name"
            placeholder="👤 Nama"
            value={form.name}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-2xl border border-gray-300 focus:ring-4 focus:ring-sky-300 text-lg"
          />
          <input
            type="email"
            name="email"
            placeholder="📧 Email"
            value={form.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-2xl border border-gray-300 focus:ring-4 focus:ring-sky-300 text-lg"
          />
          <textarea
            name="message"
            placeholder="📝 Tulis pesan kamu di sini..."
            value={form.message}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 h-32 rounded-2xl border border-gray-300 focus:ring-4 focus:ring-sky-300 text-lg"
          ></textarea>

          <Button
            type="submit"
            className="w-full bg-pink-400 hover:bg-pink-500 text-white font-bold rounded-2xl text-lg py-2 transition duration-300 ease-in-out"
          >
            🚀 Kirim Sekarang
          </Button>
        </form>

        <div className="mt-10 text-white text-center space-y-2 font-medium">
          <p>📞 WhatsApp: +62 812-3456-7890</p>
          <p>📧 Email: englishkids@email.com</p>
          <p>🕒 Senin - Jumat: 08.00 - 16.00</p>
          <p className="text-sm italic mt-1">Kami siap membantu Ayah, Ibu, atau Guru kamu!</p>
        </div>
      </div>
    </>
  );
};

export default Kontak;
