"use client";

import { useState } from "react";
import { authenticate } from "@/libs/auth/action";

export default function LoginPage() {
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (formData) => {
    const error = await authenticate(formData);

    if (error) {
      setErrorMessage(error);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-100">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-8">

        <h1 className="text-3xl font-bold text-center text-slate-800 mb-6">
          Login Inventaris
        </h1>

        <form action={handleSubmit} className="space-y-4">

          <input
            type="text"
            name="username"
            placeholder="Username"
            required
            className="w-full border border-gray-300 rounded-lg p-3 text-black"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            required
            className="w-full border border-gray-300 rounded-lg p-3 text-black"
          />

          {errorMessage && (
            <p className="text-red-500 text-sm">
              {errorMessage}
            </p>
          )}

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg"
          >
            Login
          </button>

        </form>
      </div>
    </main>
  );
}