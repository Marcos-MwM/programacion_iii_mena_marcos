class RobotGuerrero {
    constructor(public nombre: string, protected energia: number) {

    }
    obtenerEnergia(): number {
        return this.energia;
    }
    recargar(cantidad: number = 2000): void {
        if(!Number.isFinite(cantidad) || cantidad <= 0){
            throw new Error('La cantidad a recargar debe ser un número positivo.');
        }
        this.energia += cantidad;
    }
    consumir(cantidad: number = 1000): void {
        if(!Number.isFinite(cantidad) || cantidad <= 0){
            throw new Error('La cantidad a consumir debe ser un número positivo.');
        }
        this.energia -= cantidad;
    }
}

class Mazinger extends RobotGuerrero {
    constructor(energia: number) {
        super("Mazinger Z", energia);
    }
    fuegoDePuño(): number {
        const consumo = 1500;
        this.consumir(consumo);
        return 7000;
    }
    rayoFonico(): number {
        this.consumir(1000);
        return 4500;
    }
}

class Afrodita extends RobotGuerrero {
    constructor(energia: number) {
        super("Afrodita A", energia);
    }
    lanzarMisiles(): number {
        const consumo = 1000;
        this.consumir(consumo);
        return 8500;
    }
}
const mazinger2 = new Mazinger(15000);
const afrodita2 = new Afrodita(8000);

console.log(mazinger2.fuegoDePuño());
console.log(mazinger2.obtenerEnergia());

console.log(afrodita2.lanzarMisiles());
console.log(afrodita2.obtenerEnergia());

