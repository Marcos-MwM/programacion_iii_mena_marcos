

console.log('Iniciando sistema fotonico....')
try{
    const lectura = '{"energia":}'
    const datos = JSON.parse(lectura);
    console.log('Datos parseados correctamente:', datos);
}catch (error) {
    console.error('Error al parsear los datos:', error);
} finally {
    console.error('Finalizando sistema fotonico....')
}
console.log('Sistema fotonico finalizado.')