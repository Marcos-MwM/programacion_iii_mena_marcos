type Perfil = {
    nombre: string,
    edad: number,
    correo:string,
    activo:boolean
}
const perfil1 :Perfil ={
    nombre: "Juan Perez",
    edad:12,
    correo:"algo@gmail.com",
    activo:true
}

interface Producto {
    nombre: string;
    precio: number;
    stock: number;
}

const producto1: Producto = {
    nombre: "Teclado",
    precio: 25,
    stock: 10
};

const producto2: Producto = {
    nombre: "Mouse",
    precio: 15,
    stock: 20
};

console.log("Nombre del perfil:", perfil1.nombre);
console.log("Edad del perfil:", perfil1.edad);
console.log("Correo del perfil:", perfil1.correo);
console.log("Perfil activo:", perfil1.activo);

console.log("Producto 1:");
console.log("- Nombre:", producto1.nombre);
console.log("- Precio:", producto1.precio);
console.log("- Stock:", producto1.stock);

console.log("Producto 2:");
console.log("- Nombre:", producto2.nombre);
console.log("- Precio:", producto2.precio);
console.log("- Stock:", producto2.stock);

const productos: Producto[] = [
    { nombre: "Monitor", precio: 180, stock: 8 },
    { nombre: "Auriculares", precio: 45, stock: 15 }
];

console.log("Listado de productos adicionales:");
productos.forEach((producto, indice) => {
    console.log(`Producto adicional ${indice + 1}:`);
    console.log(`- Nombre: ${producto.nombre}`);
    console.log(`- Precio: $${producto.precio}`);
    console.log(`- Stock: ${producto.stock}`);
});
