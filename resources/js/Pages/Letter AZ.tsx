import React, { useState } from 'react';
import { Link } from '@inertiajs/react';

const letters = Array.from({ length: 26 }, (_, i) => String.fromCharCode(65 + i));

const LetterAZ = () => {
  const [audioPlaying, setAudioPlaying] = useState(null);

  const playAudio = (letter) => {
    const audio = new Audio(`/audio/letters/${letter}.mp3`);
    setAudioPlaying(letter);
    audio.play();
    audio.onended = () => setAudioPlaying(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-400 to-teal-400 flex flex-col items-center p-6">
      
      {/* Judul */}
      <h1 className="text-white text-4xl font-bold mb-6 drop-shadow-lg">
        Letter A - Z
      </h1>

      {/* Grid Huruf */}
      <div className="grid grid-cols-4 sm:grid-cols-6 gap-4">
        {letters.map((letter) => (
          <button
            key={letter}
            onClick={() => playAudio(letter)}
            className={`w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center rounded-2xl text-3xl font-bold shadow-md 
              ${audioPlaying === letter ? 'bg-yellow-300 scale-105' : 'bg-white hover:bg-yellow-200'} 
              transition-all duration-300`}
          >
            {letter}
          </button>
        ))}
      </div>

      {/* Tombol Kembali */}
      <Link
        href="/materi"
        className="mt-8 bg-white text-sky-600 font-semibold px-6 py-3 rounded-full shadow hover:bg-yellow-200 transition"
      >
        ⬅ Kembali ke Materi
      </Link>
    </div>
  );
};

export default LetterAZ;
