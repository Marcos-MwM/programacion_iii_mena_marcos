type PerfilCliente = {
  nombre: string;
  edad: number;
  telefono: string;
  activo: boolean;
};

const cliente: PerfilCliente = {
  nombre: "Juan Pérez",
  edad: 32,
  telefono: "555-0101",
  activo: true,
};

interface Refaccion {
  nombre: string;
  precio: number;
  existencias: number;
}

const refaccion1: Refaccion = {
  nombre: "Filtro de aceite",
  precio: 180,
  existencias: 10,
};

const refaccion2: Refaccion = {
  nombre: "Pastillas de freno",
  precio: 650,
  existencias: 6,
};

console.log("Cliente:", cliente.nombre);
console.log("Edad:", cliente.edad);
console.log("Teléfono:", cliente.telefono);
console.log("Cliente activo:", cliente.activo);

console.log("Primera refacción:");
console.log("Nombre:", refaccion1.nombre);
console.log("Precio:", refaccion1.precio);
console.log("Existencias:", refaccion1.existencias);

console.log("Segunda refacción:");
console.log("Nombre:", refaccion2.nombre);
console.log("Precio:", refaccion2.precio);
console.log("Existencias:", refaccion2.existencias);

const inventario: Refaccion[] = [
  { nombre: "Bujías", precio: 320, existencias: 8 },
  { nombre: "Batería", precio: 1450, existencias: 3 },
];

console.log("Refacciones adicionales:");
inventario.forEach((refaccion, indice) => {
  console.log(`Refacción ${indice + 1}:`);
  console.log(`Nombre: ${refaccion.nombre}`);
  console.log(`Precio: $${refaccion.precio}`);
  console.log(`Existencias: ${refaccion.existencias}`);
});
