"use client";
import { useState } from "react";
import { loginWithEmail } from "@/lib/auth";
import { useRouter } from "next/navigation";

export default function Home() {
  const [email, setEmail] = useState("");
  const router = useRouter();

  const handleLogin = async () => {
    const user = await loginWithEmail(email);
    if (user) router.push("/dashboard");
  };

  return (
    <main className="flex h-screen items-center justify-center bg-gradient-to-br from-indigo-600 to-violet-700">
      <div className="bg-white shadow-2xl rounded-2xl p-10 w-96 text-center">
        <h1 className="text-2xl font-bold mb-6">ScrollPay</h1>
        <input
          type="email"
          placeholder="Seu e-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border p-3 rounded-lg mb-4"
        />
        <button
          onClick={handleLogin}
          className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition"
        >
          Entrar
        </button>
      </div>
    </main>
  );
}
