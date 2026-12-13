class RobotGuerrero2 {
    constructor(
        public nombre: string,
        protected energia: number
    ) {
    }

    obtenerEnergia(): number {
        return this.energia;
    }

    recargar(cantidad: number=2000): void {
        if(!Number.isFinite(cantidad) || cantidad <= 0){
            throw new Error('recarga invalida');
        }
        this.energia += cantidad;
    }

    consumir(cantidad: number): void {
        if(!Number.isFinite(cantidad) || cantidad <= 0){
            throw new Error('consumo invalido');
        }
        this.energia -= cantidad;
    }
    atacar(): number {
        this.consumir(500);
        return 1000;
    }
}

class MazingerZ extends RobotGuerrero2 {
    constructor(
        energia: number){
        super('MazingerZ', energia);
    }
    fuegoDePecho(): number {
        const consumo = 3200;
        this.consumir(consumo);
        return 8000;
    }
    rayoFotonico(): number {
        this.consumir(1000);
        return 4500;
    }
    override atacar(): number {
        this.consumir(4000);
        return 7000;
    }
}

class AfroditaA extends RobotGuerrero2{
    constructor(
        energia: number){
        super('AfroditaA', energia);
    }
    lanzaerMisiles(): number {
        this.consumir(1500);
        return 8500;
    }
    override atacar(): number {
        this.consumir(500);
        return 1000;
    }
}

const mazingerZ = new MazingerZ(15000);
console.log(mazingerZ.fuegoDePecho());
console.log(mazingerZ.obtenerEnergia());

const afroditaA = new AfroditaA(8000);
console.log(afroditaA.lanzaerMisiles());
console.log(afroditaA.obtenerEnergia());