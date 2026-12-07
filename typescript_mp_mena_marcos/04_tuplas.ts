let servicioActual: [string, number] = ["Cambio de aceite", 850];
console.log("Servicio:", servicioActual[0]);
console.log("Precio:", servicioActual[1]);

servicioActual[0] = "Alineación";
servicioActual[1] = 1200;
console.log("Servicio actualizado:", servicioActual);

const costoManoObra: number = 1500;
const horasTrabajo: number = 2;

const calculoPorHora: [number, string] = horasTrabajo === 0
  ? [0, "Error: no se pueden dividir las horas entre cero"]
  : [costoManoObra / horasTrabajo, "Cálculo exitoso"];

const [precioPorHora, estadoCalculo] = calculoPorHora;

if (estadoCalculo === "Cálculo exitoso") {
  console.log("Costo por hora:", precioPorHora);
}

console.log("Resultado del cálculo:", calculoPorHora[0]);
