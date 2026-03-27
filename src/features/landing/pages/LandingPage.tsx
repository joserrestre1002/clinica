//import * as React from "react";
import { Navbar } from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import CardPsicologa from "../components/CardPsicologa";

export const LandingPage = () => {
  const [visible, setVisible] = useState(false);
  const navigate = useNavigate();
  useEffect(() => {
    setVisible(true);
  }, []);

  const piscologos = [
    {
      id: 1,
      nombre: "Judith Cota",
      especialidad: "🌟Psicóloga Especialista en Bienestar Integral🌟",
      parrafo1:
        "Lic. en Psicología con especialidad en Psicología Clínica y de la Salud, con formación en Neuroadicciones y Psicoterapia Cognitivo Conductual.",
      parrafo2:
        "👩‍⚕️Atiende adolescentes, adultos, familias y parejas para superar traumas, adicciones y desafíos emocionales.",
      imagen: "/psicoImages/doc1.jpg",
    },
    {
      id: 2,
      nombre: "Citlalli Vargas",
      especialidad: "💛Psicóloga Especialista en Duelo y Terapia Familiar💛",
      parrafo1:
        "Licenciada en Psicología Clínica, diplomada en Tanatología y Terapia Familiar y de Pareja, con enfoque Cognitivo-Conductual y Sistémico.",
      parrafo2:
        "👩‍⚕️Atiende adolescentes desde 18 años, adultos y parejas para fortalecer relaciones y superar el duelo.",
      imagen: "/psicoImages/doc2.jpg",
    },
    {
      id: 3,
      nombre: "Lizbeth Moramontes",
      especialidad: "🧠Psicóloga y Especialista en Psiconeuroeducación🧠",
      parrafo1:
        "Licenciada en Psicología Clínica, diplomada en Neuroadicciones y experta en Psicoterapia Cognitivo-Conductual con Maestría en Administración Educativa.",
      parrafo2:
        "👩‍⚕️Atiende niños, adolescentes y adultos ayudándolos a mejorar su aprendizaje y desarrollo personal.",
      imagen: "/psicoImages/doc3.jpg",
    },
    {
      id: 4,
      nombre: "Alexia Arredondo",
      especialidad: "👧Psicóloga Especialista en Infancia y Neurodesarrollo👧",
      parrafo1:
        "Licenciada en Psicología Clínica con amplia experiencia en trastornos del neurodesarrollo y aprendizaje. Brinda apoyo emocional y educativo a niños y familias.",
      parrafo2:
        "👩‍⚕️Atiende niños de 4 a 12 años, impulsando su desarrollo y bienestar.",
      imagen: "/psicoImages/doc4.jpg",
    },
    {
      id: 5,
      nombre: "Frida González",
      especialidad:
        "🎓Psicóloga Especialista en Aprendizaje y Neurodesarrollo Infantil🎓",
      parrafo1:
        "Licenciada en Psicología, Maestrante en Ciencias de la Educación, diplomada en Terapia Cognitivo-Conductual y Terapia de Lenguaje.",
      parrafo2:
        "👩‍⚕️Atiende niños y adolescentes de 2 a 15 años, potenciando sus habilidades y bienestar emocional.",
      imagen: "/psicoImages/doc5.jpg",
    },

    {
      id: 6,
      nombre: "Susy Valdes",
      especialidad:
        "🧩Psicóloga Infantil y Juvenil – Especialista en Terapia de Juego🧩",
      parrafo1:
        "Licenciada en Psicología Clínica con formación en Psicoterapia Infanto-Juvenil con enfoque Gestalt y Cognitivo-Conductual.",
      parrafo2:
        "👩‍⚕️Atiende niños y adolescentes de 10 a 19 años con terapia de juego y apoyo emocional en línea.",
      imagen: "/psicoImages/doc6.png",
    },
  ];

  const servicios = [
    {
      index: 0,
      titulo: "Psicoterapia Individual",
      icono: "/services/individual.png",
    },
    {
      index: 1,
      titulo: "Terapia de pareja",
      icono: "/services/pareja.png",
    },
    {
      index: 2,
      titulo: "Psicoterapia infanto-juvenil",
      icono: "/services/infantil.png",
    },
    {
      index: 3,
      titulo: "Terapia familiar",
      icono: "/services/familiar.png",
    },
    {
      index: 4,
      titulo: "Terapia de lenguaje",
      icono: "/services/lenguaje.png",
    },
    {
      index: 5,
      titulo: "Valoración y diagnóstico de TDAH y TEA",
      icono: "/services/diagnostico.png",
    },
    {
      index: 6,
      titulo: "Tanatología",
      icono: "/services/tanatologia.png",
    },
    {
      index: 7,
      titulo: "Rehabilitación de adicciones",
      icono: "/services/adicciones.png",
    },
  ];
  return (
    <div className="min-h-screen bg-[#f6fffa] text-white">
      <Navbar />

      <section className="relative min-h-screen w-full overflow-hidden bg-white sm:hid">
        <img
          src="/hero.jpg"
          alt="Hero"
          className="absolute inset-0 z-0 h-full w-full object-none"
        />
        <div className="absolute inset-x-0 bottom-[-60px] hidden md:block lg:ml-10 lg:flex lg:h-10/12 lg:justify-center">
          <img src="/grupo.png" alt="Hero" className="object-center" />
        </div>

        <div className="absolute inset-0 z-10 flex flex-col md:flex-row">
          <div className=" mt-20 flex h-1/2 w-full flex-col items-center justify-center bg-black/0 md:h-2/2 lg:relative lg:mt-20">
            <img
              src="/logo.png"
              alt="Hero"
              className=" h-3/12 w-3/12 object-contain lg:relative lg:right-35 lg:bottom-30 lg:h-2/12 lg:w-2/12"
            />

            <h2 className="mb-6 text-center text-sm font-bold text-[#3CA469] lg:relative lg:right-35 lg:bottom-30 lg:text-xl lg:tracking-wider">
              CREE EN TI
            </h2>

            <h2 className="  text-center text-sm font-bold text-[#00275D] lg:relative lg:right-35 lg:bottom-30 lg:mr-20 lg:text-xl lg:tracking-wider">
              CENTRO
            </h2>
            <h2 className="mb-6 text-center text-sm font-bold text-[#00275D] uppercase lg:relative lg:right-35 lg:bottom-30 lg:ml-10 lg:text-xl lg:tracking-wider lg:uppercase">
              psicoterapéutico
            </h2>
            <button
              onClick={() => navigate("login")}
              className={`
                                            transition-all duration-1000 ease-out
                                            px-6 py-3 rounded-lg font-medium
                                            bg-emerald-500 hover:bg-emerald-600
                                            relative
                                            lg:bottom-30
                                            lg:right-30
                                            hover:cursor-pointer
                                            ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"} 
                                            `}
            >
              Agenda una consulta
            </button>
          </div>

          <div className=" mt-5 h-1/2 w-full px-5 md:relative md:h-2/2">
            <div
              className={` ${visible ? " opacity-100 translate-y-0" : "opacity-0 scale-95"} mx-auto max-w-lg bg-emerald-500/60 p-6 px-10
                                    backdrop-blur-md transition-all duration-500 ease-out md:absolute md:bottom-10 md:left-0 `}
            >
              <p className="f top-30 leading-relaxed text-white">
                Nuestro compromiso es acompañarte en cada etapa de la vida,
                ofreciendo herramientas para mejorar la comunicación, fortalecer
                los vínculos y superar juntos los desafíos que puedan surgir. 💚
                Tu bienestar, tu familia, nuestra prioridad.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="relative min-h-screen w-full overflow-hidden bg-[#3CA469] py-20">
        <div className="max-w-6xl mx-auto px-6 ">
          <div className="text-center  mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold mb-4">
              Nuestros servicios
            </h2>
            <p className="text-xl">
              Te ofrecemos atención psicológica con calidez humana para toda la
              familia.
            </p>
          </div>
          <div className=" w-full h-[80%] ">
            <div className="grid  grid-cols-2 md:grid-cols-4 justify-items-center  gap-x-20 gap-y-4 px-10 lg:gap-x-12 lg:gap-y-20">
              {servicios.map((servicios, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl w-38 h-35 lg:w-50 lg:h-50 flex flex-col items-center justify-center shadow-lg pb-4 pt-4  px-3 "
                >
                  <img src={servicios.icono} className="w-15 lg:w-20 lg:mb-2" />
                  <p className="text-center font-medium text-black lg:text-xl">
                    {servicios.titulo}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="relative min-h-screen w-full overflow-hidden bg-[#3CA469]">
        <img
          src="/family.jpg"
          alt="Hero"
          className="absolute inset-0 z-0 h-full w-full lg:object-none object-cover"
        />

        <div className=" flex w-full flex-col min-h-screen  lg:h-screen relative bg-white/76">
          <div className="flex h-1/2 w-full flex-col bg-black/0 md:h-2/2 lg:relative  ">
            <img
              src="/logo.png"
              alt="Hero"
              className=" h-5/12 w-5/12 object-contain lg:relative lg:right-0 lg:bottom-0 lg:h-30 lg:w-30  mt-10 mx-auto"
            />

            <h2 className=" text-center text-xl font-bold text-[#3CA469] lg:relative lg:right-0 lg:bottom-0 lg:tracking-wider lg:text-2xl ">
              CREE EN TI
            </h2>

            <h2 className="  text-center  text-xl  text-[#4d8a31] lg:relative lg:right-0 lg:bottom-0 lg:mr-0 lg:text-2xl lg:tracking-wider ">
              Cree en ti, sana, crece, vive
            </h2>
            <h2 className="  text-center  text-xl  text-[#4d8a31] lg:relative lg:right-0 lg:bottom-0 lg:mr-0 lg:text-2xl lg:tracking-wider ">
              con propósito.
            </h2>
          </div>

          <div className="  h-1/2 w-full px-5 md:relative md:h-2/2  flex flex-col items-center ">
            <h2 className=" mt-4 text-center font-bold  text-xl text-[#103f7e] lg:relative lg:right-0 lg:bottom-0 lg:mr-0 lg:text-3xl lg:tracking-wider uppercase  pt-4">
              Comprometidos con tu bienestar
            </h2>
            <div className=" w-full lg:w-1/2  ">
              <p className="text-[#103f7e]  text-xl lg:text-2xl pt-4">
                Somos un centro especializado en salud emocional y desarrollo
                humano. Brindamos atención psicológica y terapéutica a personas
                de todas las edades, con especial enfoque en el bienestar de
                niños, adolescentes, mujeres y personas en proceso de
                rehabilitación por adicciones.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Espacio para compensar navbar fija */}
      <section className="relative min-h-screen w-[80%] m-auto overflow-hidden bg-[#f6fffa]">
        <div className="grid  lg:grid-cols-3 grid-cols-1">
          {piscologos.map((p) => (
            <CardPsicologa key={p.id} {...p} />
          ))}
        </div>
      </section>
      <section className="w-full min-h-screen"></section>
    </div>
  );
};
/**   <section className="mt-20 flex flex-col items-center bg-red-400 px-6 text-center">
          <h2 className="mb-6 text-5xl font-extrabold">
            Gestiona tu negocio de forma inteligente
          </h2>

          <p className="mb-8 max-w-2xl text-slate-400">
            Controla facturación, clientes y estadísticas en una sola plataforma
            moderna y eficiente.
          </p>

          <a
            href="https://wa.me/5216672728818"
            className="rounded-xl bg-emerald-500 px-8 py-3 text-lg font-semibold hover:bg-emerald-600"
          >
            Comenzar ahora
          </a>
        </section> */
