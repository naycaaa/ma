import React from "react";
import { Link } from "@inertiajs/react";

const Skor = ({ score = 0, total = 0, correct = 0, wrong = 0 }) => {
  const percentage = total > 0 ? Math.round((score / total) * 100) : 0;

  let message = "";
  if (percentage === 100) message = "🎉 Hebat sekali! Semua benar!";
  else if (percentage >= 80) message = "🌟 Bagus! Hampir sempurna!";
  else if (percentage >= 50) message = "👍 Lumayan! Coba lagi yuk!";
  else message = "💪 Jangan menyerah, terus berlatih!";

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-sky-400 to-teal-400 p-4 text-center">
      {/* Animasi emoji ceria */}
      <div className="text-5xl animate-bounce mb-2">🎉✨🎈</div>

      <h1 className="text-4xl font-bold text-white mb-4 drop-shadow-lg">
        Hasil Kuis Kamu
      </h1>

      <div className="bg-white rounded-2xl shadow-lg p-6 w-full max-w-md">
        <div className="text-6xl font-extrabold text-teal-500">
          {score}/{total}
        </div>
        <div className="text-lg text-gray-600 mb-4">({percentage}%)</div>

        <div className="mb-4">
          <p className="text-green-500 font-bold">✅ Benar: {correct}</p>
          <p className="text-red-500 font-bold">❌ Salah: {wrong}</p>
        </div>

        <p className="text-xl font-semibold text-gray-800 mb-4">{message}</p>

        <div className="flex flex-col gap-3">
          <Link
            href="/quiz"
            className="bg-sky-400 hover:bg-sky-500 text-white px-4 py-2 rounded-xl font-bold shadow-md transition-all"
          >
            🔄 Coba Lagi
          </Link>
          <Link
            href="/dashboard"
            className="bg-teal-400 hover:bg-teal-500 text-white px-4 py-2 rounded-xl font-bold shadow-md transition-all"
          >
            🏠 Kembali ke Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Skor;
