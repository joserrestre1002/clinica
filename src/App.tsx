import { useEffect, useState } from "react";




function App() {
  const year = getYear();
  const [dias, setDias] = useState<{numero:number, seleccionad:boolean}[]>([]);
  const [mesSeleccionado, setMesSeleccionado] = useState<{
    id: number,
      mes:string,
      dias: number
  }>({
    id: 1,
      mes:"Enero",
      dias: diaDelMes(year,1)
  });
  const Meses=[
    {
      id: 1,
      mes:"Enero",
      dias: diaDelMes(year,1)
    },
        {
      id: 2,
      mes:"Febrero",
      dias: diaDelMes(year,2)

    },    {
      id: 3,
      mes:"Marzo",      
      dias: diaDelMes(year,3)
    },    {
      id: 4,
      mes:"Abril",
      dias: diaDelMes(year,4)
    },    {
      id: 5,
      mes:"Mayo",
      dias: diaDelMes(year,5)
    },    {
      id: 6,
      mes:"Junio",
      dias: diaDelMes(year,6)
    },    {
      id: 7,
      mes:"Julio",
      dias: diaDelMes(year,7)
    },    {
      id: 8,
      mes:"Agosto",
      dias: diaDelMes(year,8)
    },    {
      id: 9,
      mes:"Septiembre",
      dias: diaDelMes(year,9)
    },    {
      id: 10,
      mes:"Octubre",
      dias: diaDelMes(year,10)
    },    {
      id: 11,
      mes:"Noviembre",
      dias: diaDelMes(year,11)
    },
    {
      id: 12,
      mes:"Diciembre",
      dias: diaDelMes(year,12)
    },
  ]


    

    function generaDias(){
 const diasac = [];

  const primerDiaSemana = new Date(year, mesSeleccionado.id - 1, 1).getDay();

  // espacios vacíos antes del día 1
  for(let i = 0; i < primerDiaSemana; i++){
    diasac.push({
      numero: 0,
      seleccionad: false
    });
  }

  // días del mes
  for(let dia = 1; dia <= mesSeleccionado.dias; dia++){
    diasac.push({
      numero: dia,
      seleccionad: false
    });
  }

  setDias(diasac);
    }

  useEffect(
    () =>{
    if(Meses.length > 0)
    {
      setMesSeleccionado(Meses[getMonth()]);
    }
  }, [])

  useEffect(()=>{

      generaDias()
  },[mesSeleccionado])
  function diaDelMes(year : number , month : number){
   return new Date(year, month, 0).getDate();
  }

  function getYear()
  {
      return new Date().getFullYear()
  }
  function getMonth()
  {
    return new Date().getMonth(); ;
  }

   function onPress(  item: {numero:number, seleccionad:boolean}) {
       setDias(prev =>
    prev.map(dia =>
      dia.numero === item.numero
        ? { ...dia, seleccionad: true }
        : { ...dia, seleccionad: false }
    )
  );
   
  }

  function generarCalendario(year:number, mes:number){
/*
Dom Lun Mar Mie Jue Vie Sab
 0   1   2   3   4   5   6
*/
  const dias = [];

  const primerDia = new Date(year, mes, 1).getDay();
  const diasMes = new Date(year, mes, 0).getDate();

  // espacios vacíos
  for(let i=0;i<primerDia;i++){
    dias.push(null);
  }

  // días del mes
  for(let d=1; d<=diasMes; d++){
    dias.push(d);
  }

  // completar calendario
  while(dias.length < 42){
    dias.push(null);
  }

  return dias;

}

  console.log(generarCalendario(2026,3))
  return (
   <div className="w-full h-full  flex   flex-col  justify-center  px-2">

        <div className="h-10%[] w-full rounded-l-2xl justify-between flex" >
            <button className="h-full w-2/12  hover:cursor-pointer bg-amber-100 hover:bg-amber-200 rounded-l-xl  text-5xl text-green-800 " onClick={() => setMesSeleccionado(mesSeleccionado.id ==1 ? Meses[11] : Meses[mesSeleccionado.id-2]) }>{"<"}</button>
            <div className="flex items-center justify-center text-4xl text-green-700  bg-amber-100 w-8/12">{mesSeleccionado.mes}</div> 
            <button className="h-full w-2/12  hover:cursor-pointer bg-amber-100 hover:bg-amber-200 rounded-r-xl text-5xl   text-green-800 " onClick={() => setMesSeleccionado(mesSeleccionado.id == 12? Meses[0]:  Meses[mesSeleccionado.id])}>{">"}</button>
        </div>
        
        <div className="grid grid-cols-7 text-center font-bold">
          <div>Dom</div>
          <div>Lun</div>
          <div>Mar</div>
          <div>Mié</div>
          <div>Jue</div>
          <div>Vie</div>
          <div>Sáb</div>
        </div>
        
        <div className="h-[50%] w-full">
          <div className="grid grid-cols-7 gap-0 w-full h-full ">
          {dias.length > 0 && dias.map(dia => (
          <button key={ dia.numero} className={` ${dia.seleccionad ? "bg-gray-500 text-white" :"bg-white rounded-sm  text-black " } rounded-md  flex items-center justify-center`}onClick={() =>onPress(dia)}>
           {dia.numero === 0?  " ":dia.numero}
          </button>
          ))}
        </div>
</div>
   </div>
    
  )
}

export default App
