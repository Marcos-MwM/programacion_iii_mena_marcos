class Taller{
    private nombre:string;
    private capacidadDeVehiculos: number;
    constructor(nombre: string, capacidadDeVehiculos: number){
    if(!Number.isInteger(capacidadDeVehiculos) || capacidadDeVehiculos <= 0 ){
            throw new Error('capacidad maxima y vehiculos deben ser números positivos')
        }
        this.nombre = nombre;
        this.capacidadDeVehiculos= capacidadDeVehiculos;
    };
    obtenerCapacidadVehiculos():number{
        return this.capacidadDeVehiculos;
    }
    calcularEspacioSobrante(vehiculos : number){
        if (vehiculos > this.capacidadDeVehiculos){
            throw new Error('La capacidad se ha visto superada')
        }
        const resultado = this.capacidadDeVehiculos - vehiculos;
        console.log(`${resultado} es el espacio sobrante para el taller ${this.nombre} `)
    }
 
    
}
const tallerOccidental = new Taller('Taller Fix-Up occidental',10);
try{
 tallerOccidental.obtenerCapacidadVehiculos();
 tallerOccidental.calcularEspacioSobrante(3);
}catch (error) {
    if (error instanceof Error){
        console.error(error.message)
    }
}
try{
 const tallerOriental = new Taller("Taller Oriental",0);
 tallerOriental.obtenerCapacidadVehiculos();
 tallerOriental.calcularEspacioSobrante(2);
}catch (error) {
    if (error instanceof Error){
        console.error(error.message)
    }
}
