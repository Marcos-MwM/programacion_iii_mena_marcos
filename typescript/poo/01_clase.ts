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