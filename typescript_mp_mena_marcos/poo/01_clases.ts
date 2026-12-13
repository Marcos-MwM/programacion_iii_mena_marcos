class Mecanico {
  nombre: string;
  rendimiento: number;

  constructor(nombre: string, rendimiento: number) {
    this.nombre = nombre;
    this.rendimiento = rendimiento;
  }

  reparar(): void {
    if (this.rendimiento >= 50) {
      console.log(`${this.nombre} está realizando una reparación.`);
    } else {
      console.log(`${this.nombre} necesita más capacitación para reparar.`);
    }
  }
}

const mecanico = new Mecanico("Juan", 23);
const pasanteConExperiencia = new Mecanico("Sol Badguy", 87);

mecanico.reparar();
pasanteConExperiencia.reparar();

class VehiculoTaller {
  nombre: string;
  energia: number;
  temperaturaMotor: number;
  mecanico?: string | null;

  constructor(
    nombre: string,
    energia: number = 40,
    temperaturaMotor: number = 20,
    mecanico?: string,
  ) {
    this.nombre = nombre;
    this.energia = energia;
    this.temperaturaMotor = temperaturaMotor;
    this.mecanico = mecanico ?? null;
  }

  puedeIniciarReparacion(): void {
    if (this.energia > 0 && this.temperaturaMotor < 100) {
      console.log(`${this.nombre} puede ingresar al área de reparación.`);
    } else {
      console.log(`${this.nombre} necesita una revisión antes de repararse.`);
    }
  }

  observarMecanico(): string {
    return this.mecanico ?? "Sin mecánico asignado";
  }
}

const vehiculoAsignado: VehiculoTaller = new VehiculoTaller(
  "Toyota Corolla",
  80,
  85,
  "Carlos",
);
vehiculoAsignado.puedeIniciarReparacion();
console.log(`Mecánico asignado: ${vehiculoAsignado.observarMecanico()}`);

const vehiculoSinMecanico: VehiculoTaller = new VehiculoTaller(
  "Nissan Versa",
  60,
  70,
);
vehiculoSinMecanico.puedeIniciarReparacion();
console.log(`Mecánico asignado: ${vehiculoSinMecanico.observarMecanico()}`);
