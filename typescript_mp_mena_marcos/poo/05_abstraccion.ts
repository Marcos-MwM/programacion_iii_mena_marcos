abstract class Motor {
    constructor(public modelo: string, protected combustible: number) {}

    abstract avanzar(km: number): void; // Contrato obligatorio

    protected gastar(litros: number): void {
        if (litros > this.combustible) throw new Error('Sin combustible');
        this.combustible -= litros;
    }

    estado(): void {
        console.log(`${this.modelo}: ${this.combustible}L restantes`);
    }
}

class MotorGasolina extends Motor {
    override avanzar(km: number): void {
        this.gastar(km * 0.08); 
    }
}

class MotorHibrido extends Motor {
    override avanzar(km: number): void {
        this.gastar(km * 0.04); 
    }
}


const motores: Motor[] = [new MotorGasolina('V6', 50), new MotorHibrido('Prius', 50)];

for (const m of motores) {
    m.avanzar(100);
    m.estado();
}