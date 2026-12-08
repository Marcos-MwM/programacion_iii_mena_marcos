abstract class FuenteEnergia {
    constructor(
        public nombre: string,
        protected energia: number,
        protected eficiencia: number
    ){

    }
    abstract generarEnergia(horas: number): number;
    abstract consumirEnergia(horas: number): number;
    abstract calcularCosto(horas: number): number;

    protected retirarEnergia(cantidad: number): number {
        if (!Number.isFinite(cantidad) || cantidad <= 0) {
            throw new Error('La cantidad de energía debe ser un número positivo.');
        }
        if (cantidad > this.energia) {
            throw new Error('No hay suficiente energía disponible.');
        }
        this.energia -= cantidad;
        return cantidad;
    }

    mostrarInformacion(): void {
        console.log(`Fuente de energía: ${this.nombre}`);
        console.log(`Energía disponible: ${this.energia} kWh`);
        console.log(`Eficiencia: ${this.eficiencia}`);
    }
}

class ReactorFotonico extends FuenteEnergia {
    override generarEnergia(horas: number): number {
        return horas * 200;
    }
    override consumirEnergia(horas: number): number {
        return this.retirarEnergia(horas * 200);
    }
    override calcularCosto(horas: number): number {
        return horas * 500;
    }
}

class GeneradorSolar extends FuenteEnergia {
    override generarEnergia(horas: number): number {
        return horas * 100;
    }
    override consumirEnergia(horas: number): number {
        return this.retirarEnergia(horas * 100);
    }
    override calcularCosto(horas: number): number {
        return horas * 200;
    }
}
const reactor = new ReactorFotonico('Reactor Fotónico', 10000, 76);
const solar = new GeneradorSolar('Generador Solar', 5000, 90);

reactor.generarEnergia(5);
reactor.calcularCosto(5);
reactor.mostrarInformacion();

solar.generarEnergia(5);
solar.calcularCosto(5);
solar.mostrarInformacion();

const generadorSolarUte = new GeneradorSolar('Generador Solar UTE', 3000, 85);