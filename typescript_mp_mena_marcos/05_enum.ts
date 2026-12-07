console.log("Los enums agrupan valores relacionados con el taller.");
enum TipoServicio {
  aceite = "Cambio de aceite",
  frenos = "Revisión de frenos",
  alineacion = "Alineación",
}

const servicioSolicitado: TipoServicio = TipoServicio.frenos;
console.log("Servicio solicitado:", servicioSolicitado);

enum EstadoOrden {
  recibida = 1,
  enRevision,
  enReparacion,
  finalizada,
}

console.log("Estados de la orden:");
console.log(EstadoOrden.recibida, EstadoOrden.enRevision, EstadoOrden.enReparacion, EstadoOrden.finalizada);

console.log("Las uniones permiten asignar distintos tipos de identificador.");
type IdentificadorOrden = number | string;
const ordenNumerica: IdentificadorOrden = 123;
const ordenAlfanumerica: IdentificadorOrden = "FIX-ABC";
console.log("Identificadores de órdenes:", ordenNumerica, ordenAlfanumerica);

console.log("Una unión literal restringe los resultados disponibles.");
type ResultadoRevision = "Aprobada" | "Requiere reparación";
let resultadoRevision: ResultadoRevision = "Aprobada";
console.log("Resultado inicial:", resultadoRevision);
resultadoRevision = "Requiere reparación";
console.log("Resultado actualizado:", resultadoRevision);

type AreaTaller = "Recepción" | "Mecánica" | "Almacén" | "Entrega";
const areaActual: AreaTaller = "Mecánica";
console.log("Área actual del vehículo:", areaActual);
