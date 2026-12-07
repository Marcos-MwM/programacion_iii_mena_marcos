const numeros: number[] = [1, 23, 4, 2];
const nombres: Array<string> = ["marlos", "ramlethal", "badsol"];

console.log("Arreglo inicial de números:", numeros);
console.log("Arreglo inicial de nombres:", nombres);

console.log("El elemento en el índice 1 es:", numeros[1]);

console.log("La cantidad de números se mide con .length:", numeros.length);
console.log("La cantidad de nombres se mide con .length:", nombres.length);

console.log("Agregamos el número 5 al final con push(5).");
numeros.push(5);
console.log("Números después de agregar:", numeros);

console.log("Agregamos un nombre al final con push().");
nombres.push("Marcos");
console.log("Nombres después de agregar:", nombres);

console.log("Modificamos el elemento del índice 2 asignándole un nuevo valor.");
nombres[2] = "Ramlethal Valentine";
console.log("Nombres después de modificar:", nombres);

console.log("Eliminamos el último número con pop().");
const numeroEliminado = numeros.pop();
console.log("Número eliminado:", numeroEliminado);
console.log("Números después de eliminar el último:", numeros);

console.log("Eliminamos un nombre desde el índice 0 con splice(0, 1).");
const nombresEliminados = nombres.splice(0, 1);
console.log("Nombre eliminado:", nombresEliminados[0]);
console.log("Nombres después de eliminar:", nombres);

console.log("La longitud final de números es:", numeros.length);
console.log("La longitud final de nombres es:", nombres.length);

type Estudiante = {
  nombre: string;
  edad: number;
  carrera: string;
};

const estudianteBase: Estudiante = {
  nombre: "Ana",
  edad: 20,
  carrera: "Programación",
};

const estudianteNuevo: Estudiante = {
  ...estudianteBase,
  nombre: "Luis",
  edad: 22,
  carrera: "Redes",
};

const estudiantes: Estudiante[] = [estudianteBase, estudianteNuevo];

console.log("Nombre del primer estudiante:", estudiantes[0].nombre);
console.log("Carrera del segundo estudiante:", estudiantes[1].carrera);

console.log("Filtramos estudiantes de 21 años o más con filter().");
const estudiantesMayores = estudiantes.filter(
  (estudiante) => estudiante.edad >= 21,
);
console.log("Estudiantes de 21 años o más:", estudiantesMayores);

console.log("Filtramos estudiantes de la carrera de Programación.");
const estudiantesDeProgramacion = estudiantes.filter(
  estudiante => estudiante.carrera === "Programación",
);
console.log("Estudiantes de Programación:", estudiantesDeProgramacion);

console.log("estudiantes tamaño: ", estudiantes.length);