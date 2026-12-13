class TallerTipos {
    constructor(
        public nombre : string,
        protected clientes:number)
        {

        }
    obtenerClientes(): number{
        return this.clientes
    }

    publicidad(cantidad : number = 200):void{
        if(!Number.isFinite(cantidad)  || cantidad <= 0){
            throw new Error ('La publicidad que se hace no puede ser negativa')
        }
        this.clientes += Math.round(cantidad * 0.24)
    }
}

class TallerElectrico extends TallerTipos {
    constructor(nombre:string,clientes:number,public especialidad : string = "Electricidad"){
        super(nombre,clientes);
    }
    override publicidad(cantidad: number = 200) : void {
        if(!Number.isFinite(cantidad)  || cantidad <= 0){
            throw new Error ('La publicidad que se hace no puede ser negativa')
        }
        this.clientes += Math.round(cantidad * 0.50)
    }
}

const tallerSur =  new TallerElectrico("Fix-up Norte",123) 
const tallerPrincipal = new TallerTipos("Fix-up Central",2003)

const sedes: TallerTipos[] = [tallerPrincipal, tallerSur];

for (const sede of sedes) {
    sede.publicidad(200);
    console.log(`${sede.nombre} (${sede.constructor.name}): ${sede.obtenerClientes()} clientes`);
}
