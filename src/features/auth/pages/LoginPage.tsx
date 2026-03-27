import React from "react";
import { useState } from "react";
import { useAuth } from "../context/useAuth";
import { useNavigate } from "react-router-dom";
export const LoginPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();

  const handleLogin = (e: React.SubmitEvent) => {
    e.preventDefault();

    console.log("Login:", { email, password });

    // Aquí conectarías tu API
    // fetch("/api/login", { method: "POST", body: JSON.stringify({ email, password }) })
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#3CA469] px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
        {/* Título */}
        <h2 className="text-3xl font-bold text-center text-[#0f2a44] mb-6">
          Iniciar sesión
        </h2>

        {/* Formulario */}
        <form onSubmit={handleLogin} className="space-y-5">
          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Correo electrónico
            </label>
            <input
              type="email"
              placeholder="ejemplo@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3CA469]"
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Contraseña
            </label>
            <input
              type="password"
              placeholder="********"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3CA469]"
              required
            />
          </div>

          {/* Botón */}
          <button
            onClick={() => login("token")}
            type="submit"
            className="w-full bg-[#3CA469] text-white py-2 rounded-lg font-semibold hover:bg-[#2f8a58] transition hover:cursor-pointer"
          >
            Entrar
          </button>
        </form>

        {/* Extra */}
        <p className="text-center text-sm text-gray-500 mt-4">
          ¿No tienes cuenta?{" "}
          <span className="text-[#3CA469] cursor-pointer">Regístrate</span>
        </p>
      </div>
    </div>
  );
};
