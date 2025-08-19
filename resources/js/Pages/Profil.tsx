// resources/js/Pages/Profile.jsx
import React from "react";
import { Link } from "@inertiajs/react";

const Profile = ({ name = "Anak Hebat", username = "english_kids", level = 1, score = 0, quizzesDone = 0, badges = [] }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-400 to-teal-400 flex flex-col items-center py-8 px-4">
      {/* Judul */}
      <h1 className="text-3xl font-bold text-white drop-shadow-lg mb-6">Profil Kamu</h1>

      {/* Kartu Profil */}
      <div className="bg-white rounded-2xl shadow-lg p-6 w-full max-w-md text-center">
        {/* Avatar */}
        <img
          src="https://cdn-icons-png.flaticon.com/512/2922/2922506.png"
          alt="Avatar"
          className="w-28 h-28 mx-auto rounded-full border-4 border-sky-300 shadow-md"
        />
        <h2 className="text-2xl font-bold mt-4">{name}</h2>
        <p className="text-gray-500">@{username}</p>
        <p className="text-teal-500 font-semibold">Level {level}</p>

        {/* Statistik */}
        <div className="grid grid-cols-2 gap-4 mt-6">
          <div className="bg-sky-100 rounded-xl p-4 shadow">
            <p className="text-2xl font-bold text-sky-600">{score}</p>
            <p className="text-gray-600 text-sm">Skor Rata-rata</p>
          </div>
          <div className="bg-teal-100 rounded-xl p-4 shadow">
            <p className="text-2xl font-bold text-teal-600">{quizzesDone}</p>
            <p className="text-gray-600 text-sm">Kuis Selesai</p>
          </div>
        </div>

        {/* Badge */}
        <h3 className="mt-6 mb-2 text-lg font-semibold text-gray-800">Pencapaian</h3>
        <div className="flex flex-wrap justify-center gap-2">
          {badges.length > 0 ? (
            badges.map((badge, idx) => (
              <span key={idx} className="bg-yellow-200 px-3 py-1 rounded-full text-sm font-bold shadow">
                🏅 {badge}
              </span>
            ))
          ) : (
            <p className="text-gray-500 text-sm">Belum ada badge</p>
          )}
        </div>

        {/* Tombol Navigasi */}
        <div className="mt-6 flex flex-col gap-3">
          <Link
            href="/dashboard"
            className="bg-sky-400 hover:bg-sky-500 text-white px-4 py-2 rounded-xl font-bold shadow-md transition-all"
          >
            🏠 Kembali ke Dashboard
          </Link>
          <Link
            href="/logout"
            method="post"
            as="button"
            className="bg-red-400 hover:bg-red-500 text-white px-4 py-2 rounded-xl font-bold shadow-md transition-all"
          >
            🚪 Logout
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Profile;
