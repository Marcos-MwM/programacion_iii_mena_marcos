let lecturaDiagnostico: any = "8500";
lecturaDiagnostico = 8500;
lecturaDiagnostico = true;
lecturaDiagnostico = null;

let lecturaCosto: any = "8500";

let costoRefaccion: number = 1500;
const totalInicial = costoRefaccion + lecturaCosto;
console.log(`Costo total: ${totalInicial}`);
lecturaCosto = 8500;
const totalActualizado = costoRefaccion + lecturaCosto;
console.log(`Costo total actualizado: ${totalActualizado}`);

const lecturaOdometro: unknown = "8500";
if (typeof lecturaOdometro === "string") {
  const kilometraje = parseInt(lecturaOdometro, 10);
  console.log(`Kilometraje registrado: ${kilometraje}`);
} else {
  console.log("La lectura del odómetro no es un texto válido");
}

function reportarFalla(mensaje: string): never {
  throw new Error(mensaje);
}

const temperaturaMotor: number = 120;
const limiteTemperatura: number = 110;
if (temperaturaMotor > limiteTemperatura) {
  reportarFalla("El motor superó la temperatura recomendada");
}
