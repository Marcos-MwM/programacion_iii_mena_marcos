const kilometrajes: number[] = [12000, 23000, 40000, 52000];
const nombresVehiculos: Array<string> = ["Sedán", "Pickup", "Hatchback"];

console.log("Kilometrajes registrados:", kilometrajes);
console.log("Vehículos en recepción:", nombresVehiculos);
console.log("Kilometraje del segundo vehículo:", kilometrajes[1]);
console.log("Cantidad de kilometrajes:", kilometrajes.length);
console.log("Cantidad de vehículos:", nombresVehiculos.length);

console.log("Registramos un kilometraje nuevo.");
kilometrajes.push(68000);
console.log("Kilometrajes actualizados:", kilometrajes);

console.log("Agregamos un vehículo a la recepción.");
nombresVehiculos.push("SUV");
console.log("Vehículos actualizados:", nombresVehiculos);

console.log("Actualizamos el nombre del tercer vehículo.");
nombresVehiculos[2] = "Camioneta";
console.log("Vehículos actualizados:", nombresVehiculos);

console.log("Retiramos el último kilometraje registrado.");
const kilometrajeRetirado = kilometrajes.pop();
console.log("Kilometraje retirado:", kilometrajeRetirado);
console.log("Kilometrajes restantes:", kilometrajes);

console.log("Retiramos el primer vehículo de la recepción.");
const vehiculosRetirados = nombresVehiculos.splice(0, 1);
console.log("Vehículo retirado:", vehiculosRetirados[0]);
console.log("Vehículos restantes:", nombresVehiculos);

type OrdenServicio = {
  cliente: string;
  anio: number;
  servicio: string;
};

const ordenBase: OrdenServicio = {
  cliente: "Ana",
  anio: 2020,
  servicio: "Cambio de aceite",
};

const ordenNueva: OrdenServicio = {
  ...ordenBase,
  cliente: "Luis",
  anio: 2023,
  servicio: "Revisión de frenos",
};

const ordenes: OrdenServicio[] = [ordenBase, ordenNueva];

console.log("Cliente de la primera orden:", ordenes[0].cliente);
console.log("Servicio de la segunda orden:", ordenes[1].servicio);

console.log("Órdenes de vehículos del año 2021 o más recientes.");
const ordenesRecientes = ordenes.filter((orden) => orden.anio >= 2021);
console.log("Órdenes recientes:", ordenesRecientes);

console.log("Órdenes de cambio de aceite.");
const cambiosDeAceite = ordenes.filter(
  (orden) => orden.servicio === "Cambio de aceite",
);
console.log("Cambios de aceite:", cambiosDeAceite);
console.log("Total de órdenes:", ordenes.length);
