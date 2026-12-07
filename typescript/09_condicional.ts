const potenciaOfensiva:number = 1000;
const potenciaDefensiva:number = 500;
const proximidad:number = 70;

const nivelDeAmenaza:number = potenciaOfensiva + potenciaDefensiva + proximidad;

let clasificacion: "bajo" | "medio" | "alto" | "crítico";

if(nivelDeAmenaza<100){
    clasificacion="bajo";
}else if(nivelDeAmenaza>=100 && nivelDeAmenaza<500){
    clasificacion="medio";
}else if(nivelDeAmenaza>=500 && nivelDeAmenaza<1000){
    clasificacion="alto";
}else{
    clasificacion="crítico";
}

console.log(`El nivel de amenaza es ${clasificacion}`);

const energia: number = 1500;
const consumoVuelo: number = 2000;

const energiaRestante: number = 1000;

const estadoVuelo: string = energia - consumoVuelo >= energiaRestante ? "vuelo seguro" : "vuelo crítico";
console.log(`El estado del vuelo es ${estadoVuelo}`);


const produccionSensor:number| null = null  ;
const produccionEmergencia:number = 1000;
const produccionTotal:number = produccionSensor ?? produccionEmergencia;
console.log(`La producción total es ${produccionTotal}`);
const lecturasRadar: number[] = [450, 788, 0, 1200, 1500, 2000, -50, 650];


let objetivosValidos: number = 0;
let objetivosEnAlcance: number = 0;
let lecturasInvalidas: number = 0;

for (const distancia of lecturasRadar) {
  if (distancia < 0) {
    lecturasInvalidas++;
    console.log(`Lectura inválida: ${distancia}`);
  } else if (distancia <= 1000) {
    objetivosEnAlcance++;
    console.log(`Objetivo en alcance: ${distancia}`);
  } else {
    objetivosValidos++;
    console.log(`Objetivo válido: ${distancia}`);
  }
}

console.log(`Total de lecturas inválidas: ${lecturasInvalidas}`);
console.log(`Total de objetivos en alcance: ${objetivosEnAlcance}`);
console.log(`Total de objetivos válidos: ${objetivosValidos}`);

function calcularConsumo(potencia: number, tiempo: number): number {
  return potencia * tiempo;
}

