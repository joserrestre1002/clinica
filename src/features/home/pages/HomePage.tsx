import { useState } from "react";

type Psicologo = {
  nombre: string;
  terapia: string;
};

const terapias = [
  "Psicoterapia Individual",
  "Terapia de Pareja",
  "Terapia Infantil",
];

const psicologos: Psicologo[] = [
  { nombre: "Judith Cota", terapia: "Psicoterapia Individual" },
  { nombre: "Frida González", terapia: "Terapia Infantil" },
  { nombre: "Alexia Arredondo", terapia: "Terapia Infantil" },
  { nombre: "Citlalli Vargas", terapia: "Terapia de Pareja" },
];

export const HomePage = () => {
  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);

  const [mes, setMes] = useState(hoy.getMonth());
  const [anio, setAnio] = useState(hoy.getFullYear());
  const [diaSeleccionado, setDiaSeleccionado] = useState<number | null>(null);
  const [terapiaSeleccionada, setTerapiaSeleccionada] = useState<string | null>(
    null,
  );
  const [psicologoSeleccionado, setPsicologoSeleccionado] = useState<
    string | null
  >(null);
  const [horaSeleccionada, setHoraSeleccionada] = useState<string | null>(null);

  const nombresMeses = [
    "Enero",
    "Febrero",
    "Marzo",
    "Abril",
    "Mayo",
    "Junio",
    "Julio",
    "Agosto",
    "Septiembre",
    "Octubre",
    "Noviembre",
    "Diciembre",
  ];

  // 🔹 Generar calendario
  const primerDiaMes = new Date(anio, mes, 1).getDay();
  const diasEnMes = new Date(anio, mes + 1, 0).getDate();

  const celdas: (number | null)[] = [];

  for (let i = 0; i < primerDiaMes; i++) celdas.push(null);
  for (let d = 1; d <= diasEnMes; d++) celdas.push(d);
  while (celdas.length < 42) celdas.push(null);

  // 🔹 Filtrar psicólogos
  const psicologosFiltrados = terapiaSeleccionada
    ? psicologos.filter((p) => p.terapia === terapiaSeleccionada)
    : [];

  // 🔹 Generar horarios
  const generarHorarios = (nombre: string) => {
    let inicio = 8;
    let fin = 13;
    let intervalo = 30;

    if (nombre === "Judith Cota") {
      inicio = 14;
      fin = 18;
      intervalo = 40;
    }

    const horarios: string[] = [];

    let minutos = inicio * 60;
    const finMin = fin * 60;

    while (minutos < finMin) {
      const h = Math.floor(minutos / 60);
      const m = minutos % 60;

      horarios.push(
        `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}`,
      );

      minutos += intervalo;
    }

    return horarios;
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 min-h-screen">
      {/* 🔵 IZQUIERDA */}
      <div className="bg-gray-100 p-6">
        <h2 className="text-xl font-bold mb-4">
          {diaSeleccionado
            ? `Fecha: ${diaSeleccionado}/${mes + 1}/${anio}`
            : "Selecciona una fecha"}
        </h2>

        {/* TERAPIAS */}
        {diaSeleccionado && (
          <>
            <h3 className="font-semibold mb-2">Terapias</h3>

            <div className="flex flex-col gap-2 mb-6">
              {terapias.map((t) => (
                <button
                  key={t}
                  onClick={() => {
                    setTerapiaSeleccionada(t);
                    setPsicologoSeleccionado(null);
                    setHoraSeleccionada(null);
                  }}
                  className={`
                    p-2 rounded-lg text-left
                    ${
                      terapiaSeleccionada === t
                        ? "bg-[#3CA469] text-white"
                        : "bg-white hover:bg-gray-200"
                    }
                  `}
                >
                  {t}
                </button>
              ))}
            </div>

            {/* PSICÓLOGOS */}
            {terapiaSeleccionada && (
              <>
                <h3 className="font-semibold mb-2">Psicólogos</h3>

                <div className="flex flex-col gap-2 mb-6">
                  {psicologosFiltrados.map((p, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        setPsicologoSeleccionado(p.nombre);
                        setHoraSeleccionada(null);
                      }}
                      className={`
                        p-2 rounded-lg text-left
                        ${
                          psicologoSeleccionado === p.nombre
                            ? "bg-[#3CA469] text-white"
                            : "bg-white hover:bg-gray-200"
                        }
                      `}
                    >
                      {p.nombre}
                    </button>
                  ))}
                </div>
              </>
            )}

            {/* HORARIOS */}
            {psicologoSeleccionado && (
              <>
                <h3 className="font-semibold mb-2">Horarios</h3>

                <div className="grid grid-cols-3 gap-2">
                  {generarHorarios(psicologoSeleccionado).map((hora) => (
                    <button
                      key={hora}
                      onClick={() => setHoraSeleccionada(hora)}
                      className={`
                        p-2 rounded-lg text-sm
                        ${
                          horaSeleccionada === hora
                            ? "bg-[#3CA469] text-white"
                            : "bg-white hover:bg-gray-200"
                        }
                      `}
                    >
                      {hora}
                    </button>
                  ))}
                </div>
              </>
            )}
          </>
        )}
      </div>

      {/* 🟢 DERECHA - CALENDARIO */}
      <div className="p-6 flex flex-col">
        {/* Selectores */}
        <div className="flex gap-4 mb-4">
          <select
            value={mes}
            onChange={(e) => setMes(Number(e.target.value))}
            className="p-2 border rounded"
          >
            {nombresMeses.map((m, i) => (
              <option key={i} value={i}>
                {m}
              </option>
            ))}
          </select>

          <select
            value={anio}
            onChange={(e) => setAnio(Number(e.target.value))}
            className="p-2 border rounded"
          >
            {Array.from(
              { length: 10 },
              (_, i) => hoy.getFullYear() - 5 + i,
            ).map((a) => (
              <option key={a} value={a}>
                {a}
              </option>
            ))}
          </select>
        </div>

        {/* Días */}
        <div className="grid grid-cols-7 text-center font-semibold mb-2">
          {["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"].map((d) => (
            <div key={d}>{d}</div>
          ))}
        </div>

        {/* Calendario */}
        <div className="grid grid-cols-7 grid-rows-6 gap-2 flex-1">
          {celdas.map((dia, index) => {
            if (!dia) return <div key={index}></div>;

            const fechaCelda = new Date(anio, mes, dia);
            const esPasado = fechaCelda < hoy;
            const seleccionado = dia === diaSeleccionado;

            return (
              <button
                key={index}
                disabled={esPasado}
                onClick={() => {
                  if (!esPasado) {
                    setDiaSeleccionado(dia);
                    setTerapiaSeleccionada(null);
                    setPsicologoSeleccionado(null);
                    setHoraSeleccionada(null);
                  }
                }}
                className={`
                  h-14 rounded-lg transition
                  ${
                    esPasado
                      ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                      : "bg-white hover:bg-green-200"
                  }
                  ${seleccionado ? "bg-[#3CA469] text-white" : ""}
                `}
              >
                {dia}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
