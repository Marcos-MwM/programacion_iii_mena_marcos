let lecturaSensor : any = "8500";
lecturaSensor=8500;
lecturaSensor=true;
lecturaSensor=null;

let lecturaSensor2: any = "8500";

let recargarEnergia: number = 1500;
const resultado= recargarEnergia + lecturaSensor2;
console.log(`Energía total ${resultado}`);
lecturaSensor2=8500;
const resultado2= recargarEnergia + lecturaSensor2;
console.log(`Energía total ${resultado2}`);

const lecturaSensor3 :unknown = "8500";
if(typeof lecturaSensor3 === "string"){
    const energiaTotal3= parseInt(lecturaSensor3) + 1500
    console.log(energiaTotal3);
}else{
    console.log("la lectura de un sensor no es un string valido")
}

function energiaReactor(mensaje:string):never{
    throw new Error(mensaje)
};

const temperatura:number = 1500;
const limiteCritico:number = 2000;
if(temperatura>limiteCritico){
    energiaReactor("El reactor ha explotado");
}   