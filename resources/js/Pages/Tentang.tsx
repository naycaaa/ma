import React from 'react';
import { Head } from '@inertiajs/react';

const About = () => {
  return (
    <>
      <Head title="Tentang Kami" />
      <div className="min-h-screen bg-gradient-to-br from-sky-400 to-teal-400 text-white px-6 py-10 font-sans">
        <div className="max-w-3xl mx-auto bg-white bg-opacity-20 rounded-3xl p-8 shadow-lg">
          <h1 className="text-4xl font-bold text-center mb-6">🌟 Tentang English Kids</h1>

          <p className="text-lg mb-4 text-justify">
            Selamat datang di <strong>English Kids</strong>, tempat belajar bahasa Inggris yang seru, menyenangkan,
            dan penuh warna untuk anak-anak Indonesia! 🌈 Kami percaya bahwa <strong>belajar itu paling asyik
            kalau sambil bermain</strong> 🎮, apalagi ditemani lagu, video, dan animasi lucu. 🎵📚
          </p>

          <h2 className="text-2xl font-semibold mt-6 mb-2">🎯 Visi Kami</h2>
          <p className="mb-4 text-justify">
            <strong>Membantu anak-anak Indonesia mencintai bahasa Inggris sejak dini</strong> dengan cara yang
            menyenangkan dan mudah dipahami.
          </p>

          <h2 className="text-2xl font-semibold mt-6 mb-2">🧩 Misi Kami</h2>
          <ul className="list-disc list-inside mb-4 space-y-1">
            <li>Membuat materi bahasa Inggris yang cocok untuk anak usia dini</li>
            <li>Menyediakan video dan permainan edukatif yang seru</li>
            <li>Memberi penghargaan dan semangat melalui kuis dan hadiah virtual</li>
            <li>Menggabungkan nilai-nilai Islami (untuk English for Muslim Kids)</li>
          </ul>

          <h2 className="text-2xl font-semibold mt-6 mb-2">📚 Apa yang Bisa Kamu Pelajari?</h2>
          <ul className="grid grid-cols-2 gap-2 mb-4 list-disc list-inside">
            <li>🔤 Alphabet</li>
            <li>🔢 Numbers</li>
            <li>🍍 Fruits</li>
            <li>🎨 Colors</li>
            <li>🐶 Animals</li>
            <li>👨‍👩‍👧 Family</li>
          </ul>

          <h2 className="text-2xl font-semibold mt-6 mb-2">💡 Kenapa Harus English Kids?</h2>
          <ul className="list-disc list-inside mb-4 space-y-1">
            <li>Desain ceria dan ramah anak</li>
            <li>Belajar sambil bermain</li>
            <li>Suara & lagu membantu pengucapan</li>
            <li>Bisa diakses dari HP, tablet, atau laptop</li>
            <li>Ada versi <strong>English for Muslim Kids</strong> dengan materi Islami</li>
          </ul>

          <h2 className="text-2xl font-semibold mt-6 mb-2">👩‍💻 Siapa Kami?</h2>
          <p className="mb-4 text-justify">
            Kami adalah tim kreatif yang peduli pada pendidikan anak-anak Indonesia. Dibuat oleh guru, desainer,
            dan pengembang yang ingin membuat belajar jadi pengalaman yang menyenangkan.
          </p>

          <h2 className="text-2xl font-semibold mt-6 mb-2">📬 Hubungi Kami</h2>
          <ul className="mb-4 space-y-1">
            <li>📧 Email: info@englishkids.id</li>
            <li>📷 Instagram: @englishkids.id</li>
            <li>🌐 Website: www.englishkids.id</li>
          </ul>
        </div>
      </div>
    </>
  );
};

export default About;
