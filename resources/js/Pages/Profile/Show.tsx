import React from 'react';
import { Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const Profile: React.FC = () => {
  // Data pengguna (contoh static — bisa kamu ganti dari props nanti)
  const user = {
    name: 'Nayla',
    email: 'nayla@email.com',
    username: 'nay_kids',
    points: 120,
    quizzesDone: 8,
    avatar: '/images/avatar-kids.png', // ganti sesuai gambar kamu
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-200 via-white to-teal-100 flex items-center justify-center p-6">
      <Card className="w-full max-w-md text-center">
        <CardContent className="flex flex-col items-center gap-4 py-6">
          <img
            src={user.avatar}
            alt="Avatar"
            className="w-24 h-24 rounded-full border-4 border-white shadow-md"
          />
          <h2 className="text-2xl font-bold text-sky-700">{user.name}</h2>
          <p className="text-sm text-gray-600">@{user.username}</p>
          <p className="text-sm text-gray-600">{user.email}</p>

          <div className="w-full mt-4 grid grid-cols-2 gap-4 text-center">
            <div className="bg-sky-100 p-3 rounded-xl shadow">
              <h4 className="text-lg font-semibold text-sky-700">{user.points}</h4>
              <p className="text-xs text-gray-500">Poin</p>
            </div>
            <div className="bg-sky-100 p-3 rounded-xl shadow">
              <h4 className="text-lg font-semibold text-sky-700">{user.quizzesDone}</h4>
              <p className="text-xs text-gray-500">Kuis Selesai</p>
            </div>
          </div>

          <div className="w-full mt-6 flex flex-col gap-2">
            <Button variant="default" className="w-full">✏️ Edit Profil</Button>
            <Button variant="outline" className="w-full" asChild>
              <Link href="/logout">🚪 Logout</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Profile;
