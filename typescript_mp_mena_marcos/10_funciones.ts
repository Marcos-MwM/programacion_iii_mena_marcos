const costoPiezas: number = 1500;
const costoManoObra: number = 2;

function calcularCostoServicio(piezas: number, manoObra: number): number {
  return piezas + manoObra;
}

const costoTotal: number = calcularCostoServicio(costoPiezas, costoManoObra);
console.log(`Costo total del servicio: $${costoTotal}`);

function calcularCostoConDescuento(
  costoBase: number,
  descuento: number,
  cargoAdicional: number,
): number {
  return costoBase * (1 - descuento) + cargoAdicional;
}

const costoBase: number = 2000;
const descuento: number = 0.15;
const cargoAdicional: number = 100;
const costoConDescuento: number = calcularCostoConDescuento(
  costoBase,
  descuento,
  cargoAdicional,
);
console.log(`Costo con descuento: $${costoConDescuento}`);

const puedeIniciarServicio = (
  presupuesto: number,
  costoEstimado: number,
  reserva: number,
  temperaturaMotor: number,
  limiteTemperatura: number,
): boolean => {
  const saldoRestante = presupuesto - costoEstimado;
  return saldoRestante >= reserva && temperaturaMotor <= limiteTemperatura;
};

const servicioAutorizado: boolean = puedeIniciarServicio(5000, 3500, 500, 90, 100);
console.log(`¿Servicio autorizado?: ${servicioAutorizado ? "Sí" : "No"}`);

function calcularBalance(
  presupuesto: number,
  gastos: number,
  servicios: number,
): {
  balancePorServicio: number;
  balanceTotal: number;
  superavit: boolean;
  observacion: string;
} {
  const balancePorServicio: number = presupuesto - gastos;
  const balanceTotal = balancePorServicio * servicios;
  const superavit = balanceTotal > 0;
  const observacion = superavit ? "Balance positivo" : "Balance negativo";
  return { balancePorServicio, balanceTotal, superavit, observacion };
}

const balance = calcularBalance(2500, 1800, 4);
console.log(`Balance por servicio: $${balance.balancePorServicio}`);
console.log(`Balance total: $${balance.balanceTotal}`);
console.log(`¿Hay superávit?: ${balance.superavit ? "Sí" : "No"}`);
console.log(`Observación: ${balance.observacion}`);

interface EstadoVehiculo {
  presupuesto: number;
  costo: number;
  reserva: number;
  temperaturaMotor: number;
  limiteTemperatura: number;
}

function evaluarEstadoVehiculo(estado: EstadoVehiculo): string {
  const { presupuesto, costo, reserva, temperaturaMotor, limiteTemperatura } = estado;
  const puedeAtender =
    presupuesto - costo >= reserva && temperaturaMotor <= limiteTemperatura;

  if (puedeAtender) {
    return "Vehículo listo para iniciar el servicio.";
  } else {
    return "Revisar presupuesto o temperatura antes de iniciar el servicio.";
  }
}

const estadoActual: EstadoVehiculo = {
  presupuesto: 7000,
  costo: 3000,
  reserva: 1000,
  temperaturaMotor: 90,
  limiteTemperatura: 100,
};
const mensajeEstado = evaluarEstadoVehiculo(estadoActual);
console.log(mensajeEstado);
