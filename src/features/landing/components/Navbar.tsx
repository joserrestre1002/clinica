import { useState } from "react";
import { useNavigate } from "react-router-dom";

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <header className="min-min-w-full fixed top-0 left-0 z-50 w-full border-b border-slate-300 bg-slate-100 backdrop-blur-md">
      <div className="bg-accent-slate-100 ml-auto flex max-w-7xl items-center justify-end px-6 py-4">
        {/* Logo */}

        {/* Desktop Menu */}
        <nav className="relative hidden items-center gap-8 md:flex">
          <h1
            onClick={() => navigate("/")}
            className="text-xl font-bold text-gray-800 cursor-pointer text-gra"
          >
            INICIO | Psicología integral
          </h1>

          {/* Dropdown Trigger */}
          <div className="relative">
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center gap-1 hover:text-gray-900 transition text-gray-500 hover:cursor-pointer"
            >
              Nuestros servicios
              <span className="text-sm">▾</span>
            </button>

            {/* Dropdown Menu */}
            {isDropdownOpen && (
              <div className="absolute top-6 left-0 w-48 border border-slate-200 bg-slate-100 text-gray-800 shadow-lg">
                <button
                  onClick={() => {
                    navigate("/login");
                    setIsDropdownOpen(false);
                  }}
                  className="block w-full text-left px-4 py-2 hover:bg-emerald-500 hover:text-slate-100 hover:cursor-pointer"
                >
                  Psicoterapia Individual
                </button>

                <button
                  onClick={() => {
                    navigate("/login");
                    setIsDropdownOpen(false);
                  }}
                  className="block w-full text-left px-4 py-2 hover:bg-emerald-500 hover:text-slate-100 hover:cursor-pointer"
                >
                  Terapia de pareja
                </button>

                <button
                  onClick={() => {
                    navigate("/login");
                    setIsDropdownOpen(false);
                  }}
                  className="block w-full text-left px-4 py-2 hover:bg-emerald-500 hover:text-slate-100 hover:cursor-pointer"
                >
                  Psicoterapia infanto-juvenil
                </button>

                <button
                  onClick={() => {
                    navigate("/login");
                    setIsDropdownOpen(false);
                  }}
                  className="block w-full text-left px-4 py-2 hover:bg-emerald-500 hover:text-slate-100 hover:cursor-pointer"
                >
                  Terapia familiar
                </button>

                <button
                  onClick={() => {
                    navigate("/login");
                    setIsDropdownOpen(false);
                  }}
                  className="block w-full text-left px-4 py-2 hover:bg-emerald-500 hover:text-slate-100 hover:cursor-pointer"
                >
                  Terapia de lenguaje
                </button>
                <button
                  onClick={() => {
                    navigate("/login");
                    setIsDropdownOpen(false);
                  }}
                  className="block w-full text-left px-4 py-2 hover:bg-emerald-500 hover:text-slate-100 hover:cursor-pointer"
                >
                  Valoración y diagnóstico de TDAH y TEA
                </button>
                <button
                  onClick={() => {
                    navigate("/login");
                    setIsDropdownOpen(false);
                  }}
                  className="block w-full text-left px-4 py-2 hover:bg-emerald-500 hover:text-slate-100 hover:cursor-pointer"
                >
                  Tanatología
                </button>
                <button
                  onClick={() => {
                    navigate("/login");
                    setIsDropdownOpen(false);
                  }}
                  className="block w-full text-left px-4 py-2 hover:bg-emerald-500 hover:text-slate-100 hover:cursor-pointer"
                >
                  Rehabilitación de adicciones
                </button>
              </div>
            )}
          </div>

          <button
            onClick={() => console.log("link")}
            className="flex items-center gap-1 hover:text-gray-900 transition text-gray-500 hover:cursor-pointer "
          >
            Psicólogos
          </button>

          <button
            onClick={() => console.log("link")}
            className="flex items-center gap-1 hover:text-gray-900 transition text-gray-500 hover:cursor-pointer "
          >
            Reseñas de pacientes
          </button>

          <button
            onClick={() => navigate("/contact")}
            className="flex items-center gap-1 hover:text-gray-900 transition text-gray-500 hover:cursor-pointer "
          >
            Contacto
          </button>
          <button
            onClick={() => navigate("/login")}
            className="bg-emerald-500 hover:bg-emerald-600 px-4 py-2 rounded-lg font-medium hover:cursor-pointer"
          >
            Ingresar
          </button>
        </nav>

        {/* Mobile Button */}
        <button
          className="text-2xl text-gray-800 md:hidden"
          onClick={() => setIsOpen(!isOpen)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="space-y-4 bg-slate-100 px-6 pb-4 md:hidden">
          <button
            onClick={() => navigate("/login")}
            className="block w-full text-left text-gray-500 bord"
          >
            Psicólogos
          </button>

          <button
            onClick={() => navigate("/login")}
            className="block w-full text-left  text-gray-500 "
          >
            Reseñas de pacientes
          </button>

          <button
            onClick={() => navigate("/login")}
            className="block w-full text-left  text-gray-500 "
          >
            Contacto
          </button>
          <button
            onClick={() => navigate("/login")}
            className="block w-full text-left  text-gray-500 "
          >
            Agendar consulta
          </button>

          <button
            onClick={() => navigate("/login")}
            className="w-full bg-emerald-500 py-2 rounded-lg hover:cursor-pointer"
          >
            Ingresar
          </button>
        </div>
      )}
    </header>
  );
};
