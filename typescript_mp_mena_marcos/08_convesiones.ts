const costoRefaccionesTexto = "8500";
const costoManoObra: number = 1500;

const costoTotal: number = parseInt(costoRefaccionesTexto, 10) + costoManoObra;
console.log(`Costo total: ${costoTotal}`);

const costoTotalConOperador: number = +costoRefaccionesTexto + costoManoObra;
console.log(`Costo total con conversión numérica: ${costoTotalConOperador}`);

const costoTotalTexto: string = costoTotal.toString();
console.log(`Costo total como texto: ${costoTotalTexto}`);

const costoTotalTextoAlternativo: string = costoTotal + "";
console.log(`Costo total como texto: ${costoTotalTextoAlternativo}`);

const horasTrabajoTexto = "2.5";
const horasTrabajo: number = parseFloat(horasTrabajoTexto);
const importeManoObra: number = horasTrabajo * costoManoObra;
console.log(`Importe de mano de obra: ${importeManoObra}`);
