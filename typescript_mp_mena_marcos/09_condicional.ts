const desgasteLlantas: number = 70;
const nivelFrenos: number = 40;
const temperaturaMotor: number = 90;

const indiceRevision: number = desgasteLlantas + nivelFrenos + temperaturaMotor;

let prioridad: "baja" | "media" | "alta" | "urgente";

if (indiceRevision < 100) {
  prioridad = "baja";
} else if (indiceRevision < 200) {
  prioridad = "media";
} else if (indiceRevision < 250) {
  prioridad = "alta";
} else {
  prioridad = "urgente";
}

console.log(`La prioridad de revisión es ${prioridad}`);

const presupuestoCliente: number = 5000;
const costoEstimado: number = 4200;
const fondoDisponible: number = 500;

const estadoPresupuesto: string =
  presupuestoCliente - costoEstimado >= fondoDisponible
    ? "presupuesto suficiente"
    : "presupuesto insuficiente";
console.log(`El estado del presupuesto es ${estadoPresupuesto}`);

const existenciasFiltro: number | null = null;
const existenciasRespaldo: number = 8;
const existenciasActuales: number = existenciasFiltro ?? existenciasRespaldo;
console.log(`Existencias disponibles: ${existenciasActuales}`);

const kilometrajesVehiculos: number[] = [4500, 7800, 0, 12000, 15000, 20000, -50, 6500];

let kilometrajesInvalidos: number = 0;
let serviciosProximos: number = 0;
let serviciosPosteriores: number = 0;

for (const kilometraje of kilometrajesVehiculos) {
  if (kilometraje < 0) {
    kilometrajesInvalidos++;
    console.log(`Kilometraje inválido: ${kilometraje}`);
  } else if (kilometraje <= 10000) {
    serviciosProximos++;
    console.log(`Vehículo próximo a servicio: ${kilometraje}`);
  } else {
    serviciosPosteriores++;
    console.log(`Vehículo con servicio posterior: ${kilometraje}`);
  }
}

console.log(`Lecturas inválidas: ${kilometrajesInvalidos}`);
console.log(`Vehículos próximos a servicio: ${serviciosProximos}`);
console.log(`Vehículos con servicio posterior: ${serviciosPosteriores}`);

function calcularCosto(piezas: number, manoObra: number): number {
  return piezas + manoObra;
}
