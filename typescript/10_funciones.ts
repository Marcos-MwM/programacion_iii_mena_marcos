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
    const energiaDisponible = energia - consumoAtaque - reserva;
    return energiaDisponible >= reserva && temperatura + incremento <= 1000;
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
  const puedeAtacar = energia - consumo >= reserva && temperatura <= 100 + incrementoTecnico;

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