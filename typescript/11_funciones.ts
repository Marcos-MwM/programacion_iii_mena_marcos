const potenciaMotor: number = 150; // en kW
const tiempoVuelo: number = 2; // en horas

function calcularConsumo(potencia: number, tiempo: number): number {
  return potencia * tiempo;
}

const consumoTotal: number = calcularConsumo(potenciaMotor, tiempoVuelo);
console.log(`Consumo total de energía: ${consumoTotal} kWh`);

function calcularPotenciaEfectiva(
  potenciaNominal: number,
  eficiencia: number,
  perdidas: number
): number {
  return potenciaNominal * eficiencia - perdidas;
}

const potenciaNominal: number = 200; // en kW
const eficiencia: number = 0.85; // 85%
const perdidas: number = 10; // en kW

const potenciaEfectiva: number = calcularPotenciaEfectiva(potenciaNominal, eficiencia, perdidas);
console.log(`Potencia efectiva: ${potenciaEfectiva} kW`);

const puedeAtacar = (energia: number, consumoAtaque: number, reserva: number, temperatura: number, incremento: number): boolean => {
    const energiaDisponible = energia - consumoAtaque;
    return energiaDisponible >= reserva && temperatura + incremento <= 100;
};

const autorizadoParaAtacar: boolean = puedeAtacar(1500, 2000, 1000, 950, 50);
console.log(`¿Autorizado para atacar? ${autorizadoParaAtacar ? "Sí" : "No"}`);

function calculaBalance(produccion: number, consumo: number, horas: number): { balancePorHora: number, balanceTotal: number, superavit: boolean, observacion: string } {  
    const balancePorHora: number = produccion - consumo;
    const balanceTotal = balancePorHora * horas;
    const superavit = balanceTotal > 0;
    const observacion = superavit ? "Superávit energético" : "Déficit energético";
    return { balancePorHora, balanceTotal, superavit, observacion };

}

const balance = calculaBalance(1500, 1200, 5);
console.log(`Balance por hora: ${balance.balancePorHora} kWh`);
console.log(`Balance total: ${balance.balanceTotal} kWh`);
console.log(`¿Hay superávit?: ${balance.superavit ? "Sí" : "No"}`);
console.log(`Observación: ${balance.observacion}`);

interface EstadoVuelo {
  energia: number;
  consumo: number;
  reserva: number;
  temperatura: number;
  incrementoTecnico: number;
}

function evaluarEstadoVuelo(estado: EstadoVuelo): string {
  const { energia, consumo, reserva, temperatura, incrementoTecnico } = estado;
  const puedeAtacar = energia - consumo >= reserva && temperatura + incrementoTecnico <= 100;

  if (puedeAtacar) {
    return "Vuelo seguro y listo para atacar.";
  } else {
    return "Alerta de energía o temperatura. No se puede atacar.";
  }
}

const estadoActual: EstadoVuelo = {
  energia: 7000,
  consumo: 0,
  reserva: 0,
  temperatura: 0,
  incrementoTecnico: 0,
};
let mensajeEstado = evaluarEstadoVuelo(estadoActual);
console.log(mensajeEstado);


let energiaInstituto: number = 5000;
let reservaInstituto: number = 1000;
let energiaMazinger: number = 200;

function recargarMazinger(cantidadSolicitada: number):void {
  if (!Number.isInteger(cantidadSolicitada) || cantidadSolicitada <= 0) {
    console.log("Cantidad solicitada no válida. Debe ser un número entero positivo.");
    return;
  }else if (energiaInstituto - cantidadSolicitada < reservaInstituto){
    console.log("No hay suficiente energía en el instituto para recargar el Mazinger.");
  }else{
    energiaMazinger += cantidadSolicitada;
    energiaInstituto -= cantidadSolicitada;
    console.log("Mazinger recargado con éxito.");
  }
  console.log(`Energía de Mazinger: ${energiaMazinger}`);
  console.log(`Energía restante en el instituto: ${energiaInstituto}`);
}

recargarMazinger(2000);
recargarMazinger(1000);

console.table({ energiaMazinger, reservaInstituto });

function calcularPotencia2(potenciadorBase: number, eficiencia1: number, amplificar?: number) {
  let potenciaFinal :number = potenciadorBase * eficiencia1;
  if (amplificar) {
    potenciaFinal *= amplificar;
  }
  return potenciaFinal;
}

const potenciadorBase: number= 200;
const eficiencia1: number = 0.8;
const potenciaConAmplificador : number = calcularPotencia2(potenciadorBase, eficiencia1, 2);
const potenciaSinAmplificador : number = calcularPotencia2(potenciadorBase, eficiencia1);
console.log(`Potencia con amplificador: ${potenciaConAmplificador}`);
console.log(`Potencia sin amplificador: ${potenciaSinAmplificador}`);

function calcularDistanciaVuelo(energia: number, velocidad: number, consumoMinuto: number = 200, reserva: number = 2500): number {
    const energiaUtilizable: number = Math.max(0, energia - reserva);
    const minutoVuelo: number = energiaUtilizable / consumoMinuto;
    const horasVuelo: number = minutoVuelo / 60;
    return velocidad * horasVuelo;
}

const energiaDisponible: number = 7000;
const velocidadVuelo: number = 300; // en km/h
const distanciaMaxima: number = calcularDistanciaVuelo(energiaDisponible, velocidadVuelo);
console.log(`Distancia máxima de vuelo: ${distanciaMaxima.toFixed(2)} km`);
const distanciaMaximaConParametros: number = calcularDistanciaVuelo(energiaDisponible, velocidadVuelo, 250, 2000);
console.log(`Distancia máxima de vuelo con parámetros personalizados: ${distanciaMaximaConParametros.toFixed(2)} km`);