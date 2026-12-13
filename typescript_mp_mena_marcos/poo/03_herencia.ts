class Taller {
    protected nombre: string;
    protected capacidadDeVehiculos: number;
    protected vehiculosActuales: number = 0;

    constructor(nombre: string, capacidadDeVehiculos: number) {
        if (!Number.isInteger(capacidadDeVehiculos) || capacidadDeVehiculos <= 0) {
            throw new Error('La capacidad debe ser un número entero positivo.');
        }
        this.nombre = nombre;
        this.capacidadDeVehiculos = capacidadDeVehiculos;
    }

    obtenerEspacioSobrante(): number {
        return this.capacidadDeVehiculos - this.vehiculosActuales;
    }

    // Método base (equivalente a consumir() en RobotGuerrero)
    ingresarVehiculos(cantidad: number = 1): void {
        if (cantidad <= 0 || this.vehiculosActuales + cantidad > this.capacidadDeVehiculos) {
            throw new Error(`No hay espacio suficiente en ${this.nombre}.`);
        }
        this.vehiculosActuales += cantidad;
    }

    // Método base (equivalente a recargar() en RobotGuerrero)
    liberarVehiculos(cantidad: number = 1): void {
        if (cantidad <= 0 || this.vehiculosActuales - cantidad < 0) {
            throw new Error('No hay tantos vehículos para retirar.');
        }
        this.vehiculosActuales -= cantidad;
    }
}

class TallerDeMantenimiento extends Taller {
    constructor(nombre: string, capacidadDeVehiculos: number) {
        super(nombre, capacidadDeVehiculos);
    }

    hacerCambioDeAceite(): string {
        this.ingresarVehiculos(1); // Usa la lógica del padre
        return `Cambio de aceite en curso. Espacios libres: ${this.obtenerEspacioSobrante()}`;
    }

    terminarServicio(): string {
        this.liberarVehiculos(1); // Usa la lógica del padre
        return `Vehículo entregado. Espacios libres: ${this.obtenerEspacioSobrante()}`;
    }
}


const tallerNorte = new TallerDeMantenimiento('Fix-Up Norte', 5);
console.log(tallerNorte.hacerCambioDeAceite()); 
console.log(tallerNorte.terminarServicio());    