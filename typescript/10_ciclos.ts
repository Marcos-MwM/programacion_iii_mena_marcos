console.log("Ciclo for");

for (let contador: number = 1; contador <= 5; contador++) {
  console.log(`Número: ${contador}`);
}

console.log("Ciclo while");

let numero: number = 1;

while (numero <= 5) {
  console.log(`Número: ${numero}`);
  numero++;
}

console.log("Ciclo do while");

let intentos: number = 1;

do {
  console.log(`Intento: ${intentos}`);
  intentos++;
} while (intentos <= 3);

console.log("Recorrido de arreglo con for");

const productos: string[] = ["Cuaderno", "Lápiz", "Regla", "Borrador"];

for (let indice: number = 0; indice < productos.length; indice++) {
  console.log(`Producto ${indice + 1}: ${productos[indice]}`);
}

console.log("Recorrido de arreglo con for of");

const notas: number[] = [8, 7, 9, 6, 10];

for (const nota of notas) {
  console.log(`Nota: ${nota}`);
}

console.log("Recorrido de objeto con for in");

const estudiante: Record<string, string | number> = {
  nombre: "Ana",
  edad: 20,
  carrera: "Programación",
};

for (const propiedad in estudiante) {
  console.log(`${propiedad}: ${estudiante[propiedad]}`);
}

console.log("Uso de break");

for (let valor: number = 1; valor <= 10; valor++) {
  if (valor === 6) {
    break;
  }
  console.log(`Valor: ${valor}`);
}

console.log("Uso de continue");

for (let valor: number = 1; valor <= 10; valor++) {
  if (valor % 2 === 0) {
    continue;
  }
  console.log(`Valor impar: ${valor}`);
}

console.log("Ciclos anidados");

for (let fila: number = 1; fila <= 3; fila++) {
  let linea: string = "";

  for (let columna: number = 1; columna <= fila; columna++) {
    linea += "* ";
  }

  console.log(linea);
}

console.log("Suma de números con for");

let suma: number = 0;

for (let valor: number = 1; valor <= 10; valor++) {
  suma += valor;
}

console.log(`La suma es: ${suma}`);

console.log("Promedio de notas");

let sumaNotas: number = 0;

for (const nota of notas) {
  sumaNotas += nota;
}

const promedioNotas: number = sumaNotas / notas.length;
console.log(`El promedio es: ${promedioNotas}`);

console.log("Buscar un elemento");

const ciudades: string[] = ["Córdoba", "Rosario", "Mendoza", "Salta"];
const ciudadBuscada: string = "Mendoza";
let encontrada: boolean = false;

for (const ciudad of ciudades) {
  if (ciudad === ciudadBuscada) {
    encontrada = true;
    break;
  }
}

console.log(`¿Se encontró ${ciudadBuscada}?: ${encontrada ? "Sí" : "No"}`);