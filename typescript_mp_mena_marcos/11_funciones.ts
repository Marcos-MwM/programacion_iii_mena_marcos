const potenciaMotor: number = 150; // en kW
const tiempoServicio: number = 2; // en horas

function calcularConsumo(potencia: number, tiempo: number): number {
  return potencia * tiempo;
}

const consumoTotal: number = calcularConsumo(potenciaMotor, tiempoServicio);
console.log(`Consumo total de energía del taller: ${consumoTotal} kWh`);

function calcularPotenciaEfectiva(
  potenciaNominal: number,
  eficiencia: number,
  perdidas: number,
): number {
  return potenciaNominal * eficiencia - perdidas;
}

const potenciaNominal: number = 200; // en kW
const eficiencia: number = 0.85; // 85%
const perdidas: number = 10; // en kW

const potenciaEfectiva: number = calcularPotenciaEfectiva(
  potenciaNominal,
  eficiencia,
  perdidas,
);
console.log(`Potencia efectiva del motor: ${potenciaEfectiva} kW`);

const puedeIniciarServicio = (
  energia: number,
  consumoRequerido: number,
  reserva: number,
  temperatura: number,
  incremento: number,
): boolean => {
  const energiaDisponible = energia - consumoRequerido - reserva;
  return energiaDisponible >= reserva && temperatura + incremento <= 100;
};

const autorizadoParaServicio: boolean = puedeIniciarServicio(1500, 500, 200, 85, 10);
console.log(
  `¿Autorizado para iniciar el servicio? ${autorizadoParaServicio ? "Sí" : "No"}`,
);

function calcularBalance(
  produccion: number,
  consumo: number,
  horas: number,
): {
  balancePorHora: number;
  balanceTotal: number;
  superavit: boolean;
  observacion: string;
} {
  const balancePorHora: number = produccion - consumo;
  const balanceTotal: number = balancePorHora * horas;
  const superavit: boolean = balanceTotal > 0;
  const observacion: string = superavit
    ? "Superávit energético del taller"
    : "Déficit energético del taller";

  return { balancePorHora, balanceTotal, superavit, observacion };
}

const balance = calcularBalance(1500, 1200, 5);
console.log(`Balance por hora: ${balance.balancePorHora} kWh`);
console.log(`Balance total: ${balance.balanceTotal} kWh`);
console.log(`¿Hay superávit?: ${balance.superavit ? "Sí" : "No"}`);
console.log(`Observación: ${balance.observacion}`);

interface EstadoVehiculo {
  energia: number;
  consumo: number;
  reserva: number;
  temperatura: number;
  incrementoTecnico: number;
}

function evaluarEstadoVehiculo(estado: EstadoVehiculo): string {
  const { energia, consumo, reserva, temperatura, incrementoTecnico } = estado;
  const puedeIniciar =
    energia - consumo >= reserva && temperatura <= 100 - incrementoTecnico;

  if (puedeIniciar) {
    return "Vehículo seguro y listo para el servicio.";
  } else {
    return "Alerta de energía o temperatura. No se puede iniciar el servicio.";
  }
}

const estadoActual: EstadoVehiculo = {
  energia: 700,
  consumo: 300,
  reserva: 100,
  temperatura: 85,
  incrementoTecnico: 5,
};
const mensajeEstado: string = evaluarEstadoVehiculo(estadoActual);
console.log(mensajeEstado);

let energiaTaller: number = 200;
let reservaTaller: number = 100;
let energiaHerramienta: number = 200;

function recargarHerramienta(cantidadSolicitada: number): void {
  if (!Number.isInteger(cantidadSolicitada) || cantidadSolicitada <= 0) {
    console.log("Cantidad solicitada no válida. Debe ser un número entero positivo.");
    return;
  } else if (energiaTaller - cantidadSolicitada < reservaTaller) {
    console.log("No hay suficiente energía en el taller para recargar la herramienta.");
  } else {
    energiaHerramienta += cantidadSolicitada;
    energiaTaller -= cantidadSolicitada;
    console.log("Herramienta recargada con éxito.");
  }
  console.log(`Energía restante en el taller: ${energiaTaller}`);
}

recargarHerramienta(20);
recargarHerramienta(300);

console.table({ energiaHerramienta, reservaTaller });

function calcularPotencia(
  potenciadorBase: number,
  eficienciaHerramienta: number,
  amplificador?: number,
): number {
  let potenciaFinal: number = potenciadorBase * eficienciaHerramienta;
  if (amplificador) {
    potenciaFinal *= amplificador;
  }
  return potenciaFinal;
}

const potenciadorBase: number = 200;
const eficienciaHerramienta: number = 0.8;
const potenciaConAmplificador: number = calcularPotencia(
  potenciadorBase,
  eficienciaHerramienta,
  2,
);
const potenciaSinAmplificador: number = calcularPotencia(
  potenciadorBase,
  eficienciaHerramienta,
);
console.log(`Potencia con amplificador: ${potenciaConAmplificador}`);
console.log(`Potencia sin amplificador: ${potenciaSinAmplificador}`);

function calcularTiempoTrabajo(
  energia: number,
  velocidadTrabajo: number,
  consumoHora: number = 200,
  reserva: number = 250,
): number {
  const energiaUtilizable: number = Math.max(0, energia - reserva);
  const horasTrabajo: number = energiaUtilizable / consumoHora;
  return velocidadTrabajo * horasTrabajo;
}

const energiaDisponible: number = 700;
const velocidadTrabajo: number = 300; // unidades por hora
const trabajoMaximo: number = calcularTiempoTrabajo(energiaDisponible, velocidadTrabajo);
console.log(`Trabajo máximo: ${trabajoMaximo.toFixed(2)} unidades`);

const trabajoConParametros: number = calcularTiempoTrabajo(
  energiaDisponible,
  velocidadTrabajo,
  250,
  200,
);
console.log(`Trabajo máximo con parámetros personalizados: ${trabajoConParametros.toFixed(2)} unidades`);
