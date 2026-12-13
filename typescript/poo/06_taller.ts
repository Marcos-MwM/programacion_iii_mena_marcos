const servicios = [
    {
        placa: "PBA-1234",
        marca: "Toyota",
        tipo: "mantenimiento",
        horas: 3,
        repuestos: 80
    },
    {
        placa: "PBC-5678",
        marca: "Chevrolet",
        tipo: "reparacion",
        horas: 5,
        repuestos: 250
    },
    {
        placa: "PBD-9012",
        marca: "Kia",
        tipo: "mantenimiento",
        horas: 2,
        repuestos: 45
    },
    {
        placa: "PBE-3456",
        marca: "Hyundai",
        tipo: "reparacion",
        horas: 8,
        repuestos: 400
    },
    {
        placa: "PBF-7890",
        marca: "Mazda",
        tipo: "diagnostico",
        horas: 2,
        repuestos: 0
    }
];

class servicioMecanico {
    public placa: string;
    public marca: string;
    public tipo: string;
    public horas: number;
    public repuestos: number;
    constructor(
    placa: string,
    marca: string,
    tipo: string,
    horas: number,
    repuestos: number
){
    this.placa = placa;
    this.marca = marca;
    this.tipo = tipo;
    this.horas = horas;
    this.repuestos = repuestos;
}

calcularManoObra(): number {
    let tarifa: number = 0;
    switch(this.tipo){
        case "mantenimiento":
            tarifa = 20;
            break;
        case "reparacion":
            tarifa = 35;
            break;
        case "diagnostico":
            tarifa = 15;
            break;
        default:
            throw new Error("Servicio no válido");

    }
    return this.horas * tarifa;
}

calcularSubtotal(): number {
    return this.repuestos + this.calcularManoObra();
}

calcularDescuento(): number {
    const subtotal: number = this.calcularSubtotal();
    let descuento: number = 0;
    if (subtotal >= 500) {
        return descuento = subtotal * 0.15;
    }
    else if (subtotal >= 200) {
        return descuento = subtotal * 0.1;
    }else{
        return descuento = 0;
    }
}
calcularIva(): number {
    const baseImponible: number = this.calcularSubtotal() - this.calcularDescuento();
    return baseImponible * 0.15;
}
calcularTotal(): number {
    return this.calcularSubtotal() - this.calcularDescuento() + this.calcularIva();
}

}

const ordenes: servicioMecanico[] = servicios.map(
    servicio => new servicioMecanico(
    servicio.placa,
    servicio.marca,
    servicio.tipo,
    servicio.horas,
    servicio.repuestos,
)
)

const facturas = ordenes.map(orden =>({
    placa : orden.placa,
    marca : orden.marca,
    repuesto : orden.repuestos,
    manoObra: orden.calcularManoObra(),
    subTotal: orden.calcularSubtotal(),
    descuento : orden.calcularDescuento(),
    iva: orden.calcularIva(),
    total: orden.calcularTotal()
}));

console.table(facturas);

for (let factura of facturas){
    console.log("----- Factura -----");
    console.log("placa:", factura.placa);
    console.log("marca:", factura.marca);
    console.log("repuestos:", factura.repuesto);
    console.log("mano de obra:", factura.manoObra);
    console.log("subtotal:", factura.subTotal);
    console.log("descuento:", factura.descuento);
    console.log("iva:", factura.iva);
    console.log("total:", factura.total);
}

const totalFacturas = facturas.reduce((acumulador, facturas ) => acumulador + facturas.total ,0)
console.log("TOTAL facturas", totalFacturas.toFixed(2))
const promedioFactura: number = totalFacturas / facturas.length;
console.log("promedio de facturas:", promedioFactura.toFixed(2))
const facturaMayor = facturas.reduce((mayor,actual) => {
    if (actual.total > mayor.total){
        return actual
    }else{
        return mayor
    }
})

console.log("factura de más valor: ", facturaMayor.placa , "valor: ", facturaMayor.total)

let contadorMantenimiento : number = 0;
let contadorReparacion : number = 0;
let contadorDiagnostico : number = 0;

for (let servicio of servicios){
    if (servicio.tipo == "mantenimiento") {
        contadorMantenimiento++;
    } else if (servicio.tipo == "reparacion") {
        contadorReparacion++;
    } else if (servicio.tipo == "diagnostico") {
        contadorDiagnostico++;
    }
}

console.log("Cantidad de mantenimientos:", contadorMantenimiento);
console.log("Cantidad de reparaciones:", contadorReparacion);
console.log("Cantidad de diagnosticos:", contadorDiagnostico);

let contadorConDescuento: number = 0;

for (let factura of facturas) {
    if (factura.descuento > 0) {
        contadorConDescuento++;
    }
}

console.log("Cantidad de facturas con descuento:", contadorConDescuento);

const vehiculosConDescuento: any[] = facturas
    .filter(factura => factura.descuento > 0)
    .map(factura => ({
        placa: factura.placa,
        marca: factura.marca,
        descuento: factura.descuento
    }));

console.log("Vehiculos con descuento:");
console.table(vehiculosConDescuento);