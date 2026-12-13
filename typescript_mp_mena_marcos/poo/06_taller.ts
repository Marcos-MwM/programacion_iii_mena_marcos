const serviciosData = [
    { placa: "PBA-1234", marca: "Toyota", tipo: "mantenimiento", horas: 3, repuestos: 80 },
    { placa: "PBC-5678", marca: "Chevrolet", tipo: "reparacion", horas: 5, repuestos: 250 },
    { placa: "PBD-9012", marca: "Kia", tipo: "mantenimiento", horas: 2, repuestos: 45 },
    { placa: "PBE-3456", marca: "Hyundai", tipo: "reparacion", horas: 8, repuestos: 400 },
    { placa: "PBF-7890", marca: "Mazda", tipo: "diagnostico", horas: 2, repuestos: 0 }
];

abstract class ServicioTaller {
    constructor(
        public placa: string,
        public marca: string,
        public horas: number,
        public repuestos: number
    ) {}

    abstract obtenerTipo(): string;
    abstract calcularManoObra(): number;

    calcularSubtotal(): number {
        return this.repuestos + this.calcularManoObra();
    }

    calcularDescuento(): number {
        const subtotal = this.calcularSubtotal();
        if (subtotal >= 500) return subtotal * 0.15;
        if (subtotal >= 200) return subtotal * 0.10;
        return 0;
    }

    calcularIva(): number {
        const baseImponible = this.calcularSubtotal() - this.calcularDescuento();
        return baseImponible * 0.15;
    }

    calcularTotal(): number {
        return this.calcularSubtotal() - this.calcularDescuento() + this.calcularIva();
    }
}

class ServicioMantenimiento extends ServicioTaller {
    override obtenerTipo(): string { return "mantenimiento"; }
    override calcularManoObra(): number { return this.horas * 20; }
}

class ServicioReparacion extends ServicioTaller {
    override obtenerTipo(): string { return "reparacion"; }
    override calcularManoObra(): number { return this.horas * 35; }
}

class ServicioDiagnostico extends ServicioTaller {
    override obtenerTipo(): string { return "diagnostico"; }
    override calcularManoObra(): number { return this.horas * 15; }
}

const ordenes: ServicioTaller[] = serviciosData.map(s => {
    switch (s.tipo) {
        case "mantenimiento": return new ServicioMantenimiento(s.placa, s.marca, s.horas, s.repuestos);
        case "reparacion":    return new ServicioReparacion(s.placa, s.marca, s.horas, s.repuestos);
        case "diagnostico":   return new ServicioDiagnostico(s.placa, s.marca, s.horas, s.repuestos);
        default: throw new Error(`Servicio no válido: