
import React from "react";
import { useForm, Link } from "@inertiajs/react";
import { KeyRound } from "lucide-react";

const Login = () => {
  const { data, setData, post, processing, errors } = useForm({
    email: "",
    password: "",
  });

  const submit = (e) => {
    e.preventDefault();
    post("/login");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-300 via-sky-400 to-teal-300 flex items-center justify-center relative overflow-hidden">
      {/* Balon animasi */}
      <img
        src="/images/ballon.jpg"
        alt="Balloon"
        className="absolute top-10 left-10 w-20 h-16 animate-bounce-slow opacity-70"
      />
      <img
        src="/images/balon.jpg"
        alt="Balloon"
        className="absolute bottom-16 right-14 w-30 h-16 animate-bounce-slow delay-200 opacity-70"
      />

      {/* Kotak Login */}
      <div className="bg-white rounded-3xl shadow-[0_0_30px_rgba(0,200,255,0.6)] p-8 w-full max-w-md text-center border-4 border-sky-200 relative z-10">
        
        {/* Maskot */}
        <div className="-mt-20 mb-4">
          <img
            src="/images/cute-owl.png"
            alt="Mascot"
            className="w-28 h-28 mx-auto drop-shadow-lg animate-bounce"
          />
        </div>

        {/* Judul */}
        <h1 className="text-3xl font-extrabold text-sky-600">
          Login Yuk!
        </h1>
        <p className="text-gray-500 text-sm mb-6">
          Petualangan bahasa Inggris dimulai di sini 🚀
        </p>

        {/* Form */}
        <form onSubmit={submit} className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            value={data.email}
            onChange={(e) => setData("email", e.target.value)}
            className="w-full p-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-sky-400"
          />
          {errors.email && <div className="text-red-500 text-sm">{errors.email}</div>}

          <input
            type="password"
            placeholder="Password"
            value={data.password}
            onChange={(e) => setData("password", e.target.value)}
            className="w-full p-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-sky-400"
          />
          {errors.password && <div className="text-red-500 text-sm">{errors.password}</div>}

          <button
            type="submit"
            disabled={processing}
            className="w-full bg-gradient-to-r from-sky-400 to-teal-400 hover:scale-105 active:scale-95 text-white py-3 rounded-full font-bold text-lg shadow-lg flex items-center justify-center gap-2 transition-transform"
          >
            <KeyRound className="w-5 h-5" /> Masuk
          </button>
        </form>

        {/* Link Registrasi */}
        <p className="text-gray-600 mt-4 text-sm">
          Belum punya akun?{" "}
          <Link href="/register" className="text-teal-500 font-bold hover:underline">
            Daftar di sini
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;


