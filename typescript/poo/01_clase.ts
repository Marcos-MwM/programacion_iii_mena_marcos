class Robot {
    nombre: string;
    energía: number;
    constructor(nombre: string, energía: number) {
        this.nombre = nombre;
        this.energía = energía;
    }

    atacar(consumo: number, reserva: number): void {
        if (consumo > this.energía) {
            throw new Error('El consumo no puede ser mayor que la energía disponible.');
        }
        this.energía -= consumo + reserva;
        console.log(`${this.nombre} ha atacado. Energía restante: ${this.energía} kWh`);
    }
}
const mazinger = new Robot('Mazinger Z', 7000);
const afrodita = new Robot('Afrodita A', 5000);
const greatMazinger = new Robot('Great Mazinger', 6000);

mazinger.atacar(1500, 500);
afrodita.atacar(1000, 300);
greatMazinger.atacar(2000, 400);
console.log('nombre del robot mazinger:', mazinger.nombre);
console.log('nombre del robot afrodita:', afrodita.nombre);
console.log('nombre del robot greatMazinger:', greatMazinger.nombre);

class BestiaMecanica {
    nombre: string;
    energia: number;
    temperatura: number;
    piloto?: string|null;
    constructor(nombre: string, energia: number = 40, temperatura: number = 20, piloto?: string) {
        this.nombre = nombre;
        this.energia = energia;
        this.temperatura = temperatura;
        this.piloto = piloto ?? null;
    }
    puedeAtacar():void{
        if (this.energia > 0 && this.temperatura < 100) {
            console.log(`${this.nombre} puede atacar.`);
        } 
    }
    observarPiloto():string{
        return this.piloto ?? "Sin piloto asignado";}
}

const bestial:BestiaMecanica = new BestiaMecanica('Bestial Mecanica', 5000, 80, 'Koji Kabuto');
bestial.puedeAtacar();
const bestial2:BestiaMecanica = new BestiaMecanica('Bestial Mecanica', 4000, 70);
bestial2.puedeAtacar();
console.log(bestial2.observarPiloto());