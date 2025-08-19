// resources/js/Pages/Register.jsx
import React, { useState, useEffect } from "react";
import { useForm, Link } from "@inertiajs/react";

const avatarPresets = [
  "https://cdn-icons-png.flaticon.com/512/2922/2922506.png",
  "https://cdn-icons-png.flaticon.com/512/147/147144.png",
  "https://cdn-icons-png.flaticon.com/512/1998/1998558.png",
  "https://cdn-icons-png.flaticon.com/512/219/219970.png",
  
];

export default function Register({ errors = {} }) {
  const { data, setData, post, processing } = useForm({
    name: "",
    username: "",
    email: "",
    password: "",
    password_confirmation: "",
    avatar_preset: avatarPresets[0],
    avatar_upload: null, // file
    age: "",
  });

  const [preview, setPreview] = useState(data.avatar_preset);

  useEffect(() => {
    // update preview when preset changes and no upload
    if (!data.avatar_upload) setPreview(data.avatar_preset);
  }, [data.avatar_preset, data.avatar_upload]);

  const onFileChange = (e) => {
    const file = e.target.files[0];
    setData("avatar_upload", file || null);
    if (file) {
      setPreview(URL.createObjectURL(file));
    } else {
      setPreview(data.avatar_preset);
    }
  };

  const submit = (e) => {
    e.preventDefault();

    // use FormData automatically by Inertia when files present
    post("/register", {
      forceFormData: true, // make sure file is sent properly
      onFinish: () => {
        // clear password fields for safety
        setData("password", "");
        setData("password_confirmation", "");
      },
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-sky-400 to-teal-400 p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6">
        <h1 className="text-2xl font-bold text-center mb-4">Daftar — English Kids</h1>
        <p className="text-center text-sm text-gray-500 mb-4">Yuk buat akun supaya bisa belajar dan dapat reward!</p>

        {/* Avatar preview */}
        <div className="flex flex-col items-center mb-4">
          <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-sky-200 shadow-md mb-2">
            <img src={preview} alt="avatar preview" className="w-full h-full object-cover" />
          </div>
          <p className="text-sm text-gray-600">Pilih avatar atau unggah foto</p>
        </div>

        <form onSubmit={submit} className="space-y-3">
          {/* Name */}
          <div>
            <label className="block text-sm font-semibold mb-1">Nama Anak</label>
            <input
              type="text"
              value={data.name}
              onChange={(e) => setData("name", e.target.value)}
              className="w-full border rounded-lg px-3 py-2"
              placeholder="Contoh: Budi"
              required
            />
            {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name}</p>}
          </div>

          {/* Username or Email */}
          <div>
            <label className="block text-sm font-semibold mb-1">Email</label>
            <input
              type="email"
              value={data.email}
              onChange={(e) => setData("email", e.target.value)}
              className="w-full border rounded-lg px-3 py-2"
              placeholder="contoh@domain.com"
              required
            />
            {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
          </div>

          {/* Age (optional) */}
          <div>
            <label className="block text-sm font-semibold mb-1">Usia (opsional)</label>
            <input
              type="number"
              value={data.age}
              onChange={(e) => setData("age", e.target.value)}
              className="w-full border rounded-lg px-3 py-2"
              placeholder="5"
              min="3"
              max="18"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-semibold mb-1">Password</label>
            <input
              type="password"
              value={data.password}
              onChange={(e) => setData("password", e.target.value)}
              className="w-full border rounded-lg px-3 py-2"
              required
            />
            {errors.password && <p className="text-xs text-red-600 mt-1">{errors.password}</p>}
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1">Konfirmasi Password</label>
            <input
              type="password"
              value={data.password_confirmation}
              onChange={(e) => setData("password_confirmation", e.target.value)}
              className="w-full border rounded-lg px-3 py-2"
              required
            />
          </div>

          {/* Avatar presets */}
          <div>
            <label className="block text-sm font-semibold mb-1">Pilih Avatar</label>
            <div className="flex gap-2 mb-2">
              {avatarPresets.map((src, idx) => (
                <button
                  type="button"
                  key={src}
                  onClick={() => {
                    setData("avatar_preset", src);
                    setData("avatar_upload", null);
                    setPreview(src);
                  }}
                  className={`w-12 h-12 rounded-full overflow-hidden border-2 ${
                    data.avatar_preset === src && !data.avatar_upload ? "border-sky-500" : "border-transparent"
                  }`}
                >
                  <img src={src} alt={`avatar ${idx}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

            {/* Upload */}
            <input type="file" accept="image/*" onChange={onFileChange} className="block w-full text-sm" />
            {errors.avatar && <p className="text-xs text-red-600 mt-1">{errors.avatar}</p>}
          </div>

          <button
            type="submit"
            disabled={processing}
            className="w-full bg-sky-500 hover:bg-sky-600 text-white py-2 rounded-xl font-bold transition"
          >
            Daftar Sekarang
          </button>

          <p className="text-center text-sm text-gray-500">
            Sudah punya akun?{" "}
            <Link href="/login" className="text-teal-600 font-semibold hover:underline">
              Masuk
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
