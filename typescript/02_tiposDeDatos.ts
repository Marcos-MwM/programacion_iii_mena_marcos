// Tipos de datos primitivos
let nombre: string = "Marcos";
let edad: number = 25;
let estudiante: boolean = true;
let sinValor: null = null;
let sinDefinir: undefined = undefined;

// Tipos compuestos
let calificaciones: number[] = [8, 9, 10];
let materias: string[] = ["Programación", "Bases de datos", "Redes"];

// Tupla
let persona: [string, number] = ["Marcos", 25];

// Objeto
let usuario: {
  nombre: string;
  activo: boolean;
} = {
  nombre: "Marcos",
  activo: true,
};

// Unión
let identificador: number | string = 100;
identificador = "USR-100";

// Alias de tipo
type Rol = "administrador" | "docente" | "estudiante";
let rol: Rol = "estudiante";

// Tipos especiales
let datoDesconocido: unknown = "Texto";
let datoCualquiera: any = 42;
datoCualquiera = "Ahora soy texto";

function saludar(nombre: string): string {
  return `Hola, ${nombre}`;
}

function finalizarPrograma(): void {
  console.log("Programa finalizado");
}

console.log(nombre);
console.log(edad);
console.log(estudiante);
console.log(sinValor);
console.log(sinDefinir);
console.log(calificaciones);
console.log(materias);
console.log(persona);
console.log(usuario);
console.log(identificador);
console.log(rol);
console.log(datoDesconocido);
console.log(saludar(nombre));
finalizarPrograma();