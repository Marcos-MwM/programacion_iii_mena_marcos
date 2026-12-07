console.log("ENUMS: agrupan valores relacionados bajo un mismo nombre.");
enum Color {
    rojo = "rojo",
    verde = "verde",
    azul = "azul"
}

const colorFavorito : Color = Color.azul;
console.log("Enum de texto: colorFavorito usa uno de los valores de Color.");
console.log(`Color favorito: ${colorFavorito}`);

enum Estado {
     activo = 1,
     inactivo,
     pendiente
};
console.log("Enum numérico: al iniciar en 1, los siguientes valores aumentan automáticamente.");
console.log("Valores de Estado:", Estado.activo, Estado.inactivo, Estado.pendiente);

console.log("UNIONES: permiten que una variable acepte más de un tipo.");
type ID = number | string;
const id1 : ID = 123;
const id2 : ID = "ABC";
console.log("ID puede ser un número o un texto:", id1, id2);

console.log("Una unión literal limita la variable a los textos indicados.");
type ResultadoOperacion = "Exitoso" | "Fallido";
let resultado1: ResultadoOperacion = "Exitoso";
console.log("Resultado inicial:", resultado1);
resultado1 = "Fallido";
console.log("También se puede cambiar por otra opción permitida:", resultado1);

type Direccion = "Norte" | "Sur" | "Este" | "Oeste";
const direccion1: Direccion = "Norte";
console.log("Direccion solo permite Norte, Sur, Este u Oeste:", direccion1);
