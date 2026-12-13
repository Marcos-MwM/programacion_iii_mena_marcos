class MaquinaGuerra {
    private nombre: string;
    private energia: number;
    private capacidadMaxima: number;
    constructor(nombre: string, capacidadMaxima: number,energia: number) {
        if (!Number.isFinite(capacidadMaxima) || capacidadMaxima <= 0) {
            throw new Error('La capacidad máxima debe ser un número positivo.');
        }
        this.nombre = nombre;
        this.energia = energia;
        this.capacidadMaxima = capacidadMaxima;
    }
    obtenerEnergia(): number {
        return this.energia;
    }
    recargarEnergia(cantidad: number):void{
        if(this.energia + cantidad > this.capacidadMaxima){
            throw new Error('La recarga excede la capacidad máxima de energía.');
        }
        this.energia += cantidad;
        console.log(`${this.nombre} ha sido recargado. Energía actual: ${this.energia} kWh`);
    }
    consumirEnergia(cantidad: number):void{
        if(cantidad > this.energia){
            throw new Error('No hay suficiente energía para consumir.');
        }
        this.energia -= cantidad;
        console.log(`${this.nombre} ha consumido energía. Energía restante: ${this.energia} kWh`);
    }
}
const mazingerGuerra = new MaquinaGuerra('Mazinger Z', 10000, 7000);
try {
    mazingerGuerra.recargarEnergia(2000);
    mazingerGuerra.consumirEnergia(5000);
    console.log('Energía actual de Mazinger Z:', mazingerGuerra.obtenerEnergia());
}catch (error) {
    if (error instanceof Error) {
        console.error(error.message);
    }
} 