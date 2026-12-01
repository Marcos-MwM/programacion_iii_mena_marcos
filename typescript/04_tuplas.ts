// 04_tuplas.ts

// Tupla: [string, number]
let a: [string, number] = ["Peso", 70];
console.log("Elemento:", a[0]);
console.log("Valor:", a[1]);

// Modificando los elementos de la tupla
a[0] = "Altura";
a[1] = 180;
console.log("Tupla a modificada:", a);

// Tupla como retorno de una división segura
const numeroA: number = 10;
const numeroB: number = 20;

const divisionResultado: [number, string] = numeroB === 0
    ? [0, "Error: División por cero"]
    : [numeroA / numeroB, "Exitoso"];

// Desestructuración de la tupla
const [resultado, estado] = divisionResultado;

if (estado === "Exitoso") {
    console.log("Resultado de la división:", resultado);
}

console.log("Resultado de la división:", divisionResultado[0]);