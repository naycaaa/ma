import React from 'react';
import { Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';

const Dashboard: React.FC = () => {
  const menuItems = [
    {
      emoji: '🔤',
      title: 'Belajar',
      desc: 'Yuk belajar huruf, angka, hewan, warna, dan banyak lagi!',
      link: '/materi',
      bg: 'bg-yellow-200',
    },
    {
      emoji: '🎮',
      title: 'Main Kuis',
      desc: 'Coba tebak dan pilih jawaban yang benar!',
      link: '/kuis',
      bg: 'bg-green-200',
    },
    {
      emoji: '🏆',
      title: 'Skor Kamu',
      desc: 'Lihat berapa banyak bintang yang kamu kumpulkan!',
      link: '/skor',
      bg: 'bg-pink-200',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-400 to-teal-400 p-4">
      {/* Navigasi */}
      <nav className="bg-white shadow-md px-4 py-3 flex justify-between items-center rounded-b-xl mb-6">
        <h1 className="text-xl font-bold text-sky-600">🌟 English Kids</h1>
        <div className="space-x-4 flex items-center">
          <Link href="/dashboard" className="text-sky-700 font-semibold hover:underline">Beranda</Link>
          <Link href="/materi" className="text-sky-700 font-semibold hover:underline">Belajar</Link>
          <Link href="/kuis" className="text-sky-700 font-semibold hover:underline">Kuis</Link>
          <Link href="/skor" className="text-sky-700 font-semibold hover:underline">Skor</Link>
          <Link href="/profil" className="text-sky-700 font-semibold hover:underline">Profil</Link>
          <Link href="/logout" className="text-red-600 font-semibold hover:underline">🔘 Logout</Link>
        </div>
      </nav>

      {/* Isi Dashboard */}
      <h1 className="text-4xl font-extrabold text-center text-white drop-shadow mb-6 animate-bounce">
        🎉 Selamat Datang di English Kids!
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {menuItems.map((item, idx) => (
          <div
            key={idx}
            className={`rounded-3xl p-6 shadow-xl text-center ${item.bg} hover:scale-105 transform transition duration-300`}
          >
            <div className="text-6xl mb-2">{item.emoji}</div>
            <h2 className="text-2xl font-bold text-sky-700">{item.title}</h2>
            <p className="text-sm text-gray-700 mb-3">{item.desc}</p>
            <Button asChild className="bg-white text-sky-700 font-bold hover:bg-sky-100">
              <Link href={item.link}>Buka</Link>
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
