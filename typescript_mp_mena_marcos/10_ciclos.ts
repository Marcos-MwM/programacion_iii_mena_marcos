console.log("Ciclo for");

for (let vehiculo: number = 1; vehiculo <= 5; vehiculo++) {
  console.log(`Vehículo revisado: ${vehiculo}`);
}

console.log("Ciclo while");

let servicio: number = 1;

while (servicio <= 5) {
  console.log(`Servicio mecánico en proceso: ${servicio}`);
  servicio++;
}

console.log("Ciclo do while");

let inspeccion: number = 1;

do {
  console.log(`Inspección del motor: ${inspeccion}`);
  inspeccion++;
} while (inspeccion <= 3);

console.log("Recorrido de arreglo con for");

const repuestos: string[] = [
  "Filtro de aceite",
  "Pastillas de freno",
  "Bujías",
  "Correa",
];

for (let indice: number = 0; indice < repuestos.length; indice++) {
  console.log(`Repuesto ${indice + 1}: ${repuestos[indice]}`);
}

console.log("Recorrido de arreglo con for of");

const costosReparacion: number[] = [800, 1200, 950, 600, 1500];

for (const costo of costosReparacion) {
  console.log(`Costo de reparación: $${costo}`);
}

console.log("Recorrido de objeto con for in");

const vehiculo: Record<string, string | number> = {
  marca: "Toyota",
  modelo: "Corolla",
  año: 2018,
};

for (const propiedad in vehiculo) {
  console.log(`${propiedad}: ${vehiculo[propiedad]}`);
}

console.log("Uso de break");

for (let nivel: number = 1; nivel <= 10; nivel++) {
  if (nivel === 6) {
    console.log("Se detiene la revisión por falla crítica.");
    break;
  }
  console.log(`Nivel de revisión: ${nivel}`);
}

console.log("Uso de continue");

for (let turno: number = 1; turno <= 10; turno++) {
  if (turno % 2 === 0) {
    continue;
  }
  console.log(`Turno impar para atención: ${turno}`);
}

console.log("Ciclos anidados");

for (let elevador: number = 1; elevador <= 3; elevador++) {
  let linea: string = "";

  for (let estacion: number = 1; estacion <= elevador; estacion++) {
    linea += "■ ";
  }

  console.log(`Elevador ${elevador}: ${linea}`);
}

console.log("Suma de costos con for");

let costoTotal: number = 0;

for (let valor: number = 1; valor <= 10; valor++) {
  costoTotal += valor;
}

console.log(`La suma de costos es: $${costoTotal}`);

console.log("Promedio de costos de reparación");

let sumaCostos: number = 0;

for (const costo of costosReparacion) {
  sumaCostos += costo;
}

const promedioCostos: number = sumaCostos / costosReparacion.length;
console.log(`El promedio de costos es: $${promedioCostos}`);

console.log("Buscar un repuesto");

const inventario: string[] = [
  "Filtro de aire",
  "Aceite 5W-30",
  "Bujías",
  "Pastillas de freno",
];
const repuestoBuscado: string = "Bujías";
let encontrado: boolean = false;

for (const repuesto of inventario) {
  if (repuesto === repuestoBuscado) {
    encontrado = true;
    break;
  }
}

console.log(
  `¿Se encontró ${repuestoBuscado}?: ${encontrado ? "Sí" : "No"}`,
);
