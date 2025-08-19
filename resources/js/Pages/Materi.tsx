import React, { useState } from 'react';
import { Link } from '@inertiajs/react';

interface SubmateriItem {
  title: string;
  slug: string;
  videoUrl: string;
  icon: string;
}

interface MateriItem {
  title: string;
  slug: string;
  icon: string;
  color: string;
  submateri: SubmateriItem[];
}

const materiList: MateriItem[] = [
  {
    title: 'Alphabet',
    slug: 'alphabet',
    icon: '🔤',
    color: 'bg-yellow-200',
    submateri: [
      { title: 'Letter A-Z', slug: 'letter-a-z', videoUrl: 'https://www.youtube.com/embed/75p-N9YKqNo', icon: '🅰️' },
      { title: 'Lowercase Letters', slug: 'lowercase-letters', videoUrl: 'https://www.youtube.com/embed/d4tpyF5c4WA', icon: '🔡' },
    ],
  },
  {
    title: 'Animals',
    slug: 'animals',
    icon: '🐶',
    color: 'bg-pink-200',
    submateri: [
      { title: 'Sea Animals', slug: 'sea-animals', videoUrl: '', icon: '🐳' },
      { title: 'Land Animals', slug: 'land-animals', videoUrl: '', icon: '🐘' },
      { title: 'Farm Animals', slug: 'farm-animals', videoUrl: '', icon: '🐮' },
      { title: 'Zoo Animals', slug: 'zoo-animals', videoUrl: '', icon: '🦁' },
      { title: 'Rare Animals', slug: 'rare-animals', videoUrl: '', icon: '🦕' },
    ],
  },
  {
    title: 'Fruits',
    slug: 'fruits',
    icon: '🍎',
    color: 'bg-green-200',
    submateri: [
      { title: 'Fruits - Tropical', slug: 'fruits-tropical', videoUrl: '', icon: '🥭' },
    ],
  },
  {
    title: 'Numbers',
    slug: 'numbers',
    icon: '🔢',
    color: 'bg-blue-200',
    submateri: [
      { title: 'Numbers 1-10', slug: 'numbers-1-10', videoUrl: '', icon: '1️⃣' },
    ],
  },
  {
    title: 'Colors',
    slug: 'colors',
    icon: '🎨',
    color: 'bg-purple-200',
    submateri: [
      { title: 'Primary Colors', slug: 'primary-colors', videoUrl: '', icon: '🔴' },
      { title: 'Rainbow Colors', slug: 'rainbow-colors', videoUrl: '', icon: '🌈' },
      { title: 'Bright Colors', slug: 'bright-colors', videoUrl: '', icon: '💡' },
      { title: 'Dark Colors', slug: 'dark-colors', videoUrl: '', icon: '🌑' },
      { title: 'Neutral Colors', slug: 'neutral-colors', videoUrl: '', icon: '⚪' },
      { title: 'Pastel Colors', slug: 'pastel-colors', videoUrl: '', icon: '🩵' },
    ],
  },
  {
    title: 'Family',
    slug: 'family',
    icon: '👨‍👩‍👧‍👦',
    color: 'bg-orange-200',
    submateri: [
      { title: 'Immediate Family', slug: 'immediate-family', videoUrl: '', icon: '👨‍👩‍👧' },
      { title: 'Extended Family', slug: 'extended-family', videoUrl: '', icon: '👵👴' },
      { title: 'Family Roles', slug: 'family-roles', videoUrl: '', icon: '🧑‍🏫' },
    ],
  },
];

const MateriPage: React.FC = () => {
  const [openSlug, setOpenSlug] = useState<string | null>(null);

  const toggle = (slug: string) => {
    setOpenSlug((prev) => (prev === slug ? null : slug));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-400 to-teal-400 py-8 px-4">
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
      <h1 className="text-4xl text-white font-bold text-center mb-6">🎉 Ayo Belajar!</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-4xl mx-auto">
        {materiList.map((materi) => (
          <div key={materi.slug} className={`rounded-2xl shadow-lg p-5 ${materi.color}`}>
            <button
              onClick={() => toggle(materi.slug)}
              className="w-full text-left text-2xl font-bold flex items-center gap-3"
            >
              <span className="text-3xl">{materi.icon}</span> {materi.title}
            </button>

            {openSlug === materi.slug && (
              <div className="mt-4 grid grid-cols-2 gap-3">
                {materi.submateri.map((sub) => (
                  <Link
                    key={sub.slug}
                    href={`/materi/${materi.slug}/${sub.slug}`}
                    className="bg-white hover:bg-yellow-100 text-sky-900 font-semibold rounded-xl py-2 px-3 text-center transition-all text-sm flex flex-col items-center"
                  >
                    <span className="text-xl">{sub.icon}</span>
                    <span>{sub.title}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

    </div>
  );
};

export default MateriPage;
