import React, { useEffect, useState } from 'react';
import { Link } from '@inertiajs/react';

const slogans = [
  "🌟 Learn English with fun!",
  "🔓 Unlock your future with words!",
  "🌍 Explore the world through English!",
  "🧠 English for bright young minds!",
];

const Landing: React.FC = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % slogans.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-400 to-teal-400 flex flex-col justify-center items-center text-center px-6 py-12 text-white font-[Fredoka]">
      {/* Judul */}
      <h1 className="text-5xl md:text-6xl font-extrabold mb-6 drop-shadow-lg">
        🎉 Welcome to English Kids!
      </h1>

      {/* Deskripsi */}
      <p className="text-lg md:text-xl max-w-xl mb-6 text-white/90 font-medium">
        Belajar sambil bermain bersama jutaan keluarga yang suka konten edukatif dan menyenangkan! 100% aman dan bebas iklan. 🎈📚
      </p>

      {/* Slogan Berubah */}
      <p className="text-2xl font-bold italic h-10 mb-10 animate-pulse">
        {slogans[index]}
      </p>

      {/* Tombol Aksi */}
      <div className="flex flex-col sm:flex-row gap-5">
        <Link
          href="/login"
          className="bg-white text-teal-600 px-8 py-3 rounded-full font-bold text-lg hover:bg-teal-100 hover:scale-110 transition duration-300 shadow-lg"
        >
          🔐 Login
        </Link>
        <Link
          href="/register"
          className="bg-white text-sky-600 px-8 py-3 rounded-full font-bold text-lg hover:bg-sky-100 hover:scale-110 transition duration-300 shadow-lg"
        >
          📝 Pendaftaran
        </Link>
      </div>

      {/* Tambahan Ornamen (opsional) */}
      <div className="absolute bottom-4 text-sm text-white/60">
        Made with ❤️ for young learners
      </div>
    </div>
  );
};

export default Landing;
