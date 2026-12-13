console.log("Iniciando diagnóstico mecánico...");

try {
  const lecturaInvalida = '{"temperatura":}';
  const datos = JSON.parse(lecturaInvalida);
  console.log("Datos del diagnóstico parseados correctamente:", datos);
} catch (error) {
  console.error("Error al leer los datos del diagnóstico:", error);
} finally {
  console.log("Finalizando lectura del sistema mecánico...");
}

console.log("Sistema mecánico finalizado.");

try {
  const lecturaValida = '{"temperaturaMotor":90,"presionAceite":4.2}';
  const datosVehiculo = JSON.parse(lecturaValida);
  console.log("Datos válidos del vehículo:", datosVehiculo);
} catch (error) {
  console.error("No se pudo interpretar la lectura del vehículo:", error);
}
