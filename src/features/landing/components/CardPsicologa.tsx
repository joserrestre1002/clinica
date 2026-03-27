type Props = {
  nombre: string;
  especialidad: string;
  parrafo1: string;
  parrafo2: string;
  imagen: string;
};

export default function CardPsicologa({
  nombre,
  especialidad,
  parrafo1,
  parrafo2,
  imagen,
}: Props) {
  return (
    <div className="flex justify-center items-center mt-40  ">
      <div className="relative  w-70 lg:w-80 bg-[#3CA469] rounded-3xl pt-20 pb-8 px-6 text-center shadow-lg">
        {/* Imagen */}
        <div className="absolute -top-16 left-1/2 transform -translate-x-1/2">
          <img
            src={imagen}
            alt=""
            className="w-30 h-30 rounded-full border-8 border-[#3CA469] bg-[#3CA469] object-cover  object-[50%_0%] scale-125"
          />
        </div>

        {/* Nombre */}
        <h2 className="text-xl font-bold text-[#0f2a44] mb-2 pt-10">
          {nombre}
        </h2>
        {/* Subtitulo */}
        <p className="text-sm font-semibold text-[#0f2a44] mb-4">
          {especialidad}
        </p>
        {/* Descripción */}
        <p className="text-sm text-[#0f2a44] leading-relaxed">{parrafo1}</p>
        <p className="text-sm text-[#0f2a44] mt-4 leading-relaxed">
          {parrafo2}
        </p>
      </div>
    </div>
  );
}
