let nombreMecanico: string = "Marcos";
let edadMecanico: number = 25;
let tallerAbierto: boolean = true;
let ordenSinAsignar: null = null;
let mecanicoNoAsignado: undefined = undefined;

let kilometrajes: number[] = [12000, 45000, 78000];
let servicios: string[] = ["Cambio de aceite", "Alineación", "Afinación"];

let vehiculo: [string, number] = ["Sedán", 2022];

let cliente: {
  nombre: string;
  activo: boolean;
} = {
  nombre: "Ana López",
  activo: true,
};

let numeroOrden: number | string = 100;
numeroOrden = "FIX-100";

type RolTaller = "mecánico" | "recepcionista" | "gerente";
let rolTaller: RolTaller = "mecánico";

let diagnosticoPendiente: unknown = "Revisar frenos";
let datoServicio: any = 42;
datoServicio = "Servicio completado";

function saludarCliente(nombre: string): string {
  return `Hola, ${nombre}. Bienvenido a FixUp.`;
}

function cerrarOrden(): void {
  console.log("Orden de servicio cerrada");
}

console.log(nombreMecanico);
console.log(edadMecanico);
console.log(tallerAbierto);
console.log(ordenSinAsignar);
console.log(mecanicoNoAsignado);
console.log(kilometrajes);
console.log(servicios);
console.log(vehiculo);
console.log(cliente);
console.log(numeroOrden);
console.log(rolTaller);
console.log(diagnosticoPendiente);
console.log(saludarCliente(cliente.nombre));
cerrarOrden();
