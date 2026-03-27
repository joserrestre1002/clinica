import { useState } from "react";

export default function ContactPage() {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [mensaje, setMensaje] = useState("");

  const handleSubmit = (e: React.SubmitEvent) => {
    e.preventDefault();

    console.log({ nombre, email, mensaje });

    // Aquí conectas tu API (ejemplo)
    /*
    fetch("/api/contacto", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ nombre, email, mensaje }),
    });
    */
  };

  return (
    <section className="min-h-screen bg-gray-100 py-16 px-4">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10">
        {/* 📍 MAPA */}
        <div className="w-full h-[400px] rounded-2xl overflow-hidden shadow-lg">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3621.8625681643102!2d-107.45188162463094!3d24.800159077968686!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x86bcd9e7ad39be73%3A0x3d66d645e9a9ed4e!2sPsic%C3%B3loga%20Judith%20Cota!5e0!3m2!1ses!2smx!4v1774356369629!5m2!1ses!2smx"
            className="w-full h-full border-0"
            loading="lazy"
          />
        </div>

        {/* ✉️ FORMULARIO */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-[#0f2a44] mb-6">
            Contáctanos
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Nombre */}
            <input
              type="text"
              placeholder="Tu nombre"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3CA469]"
              required
            />

            {/* Email */}
            <input
              type="email"
              placeholder="Tu correo"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3CA469]"
              required
            />

            {/* Mensaje */}
            <textarea
              placeholder="Escribe tu mensaje..."
              value={mensaje}
              onChange={(e) => setMensaje(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg h-32 resize-none focus:outline-none focus:ring-2 focus:ring-[#3CA469]"
              required
            />

            {/* Botón */}
            <button
              type="submit"
              className="w-full bg-[#3CA469] text-white py-2 rounded-lg font-semibold hover:bg-[#2f8a58] transition"
            >
              Enviar mensaje
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
