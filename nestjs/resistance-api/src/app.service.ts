import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!';
  };
  getHealth(): any{
    return{
    service: 'resistan-api',
    autor: 'Ing. Francisco Higuera',
    version: '0.0.1'}
  }
  createRegistroAlumno():any{
    return{
      nombre: 'Koyi',
      apellido: 'Ing. Francisco Higuera',
      carrera: ''
    }
  }
  getUsuario(id:string):any{
    return {id:id,
      nombre: ' Koyi con ID',
      apellido: 'Kabuto',
      carrera:'piloto'
    }
  }

  getOrdenes(estado:string,pagado:string):any{
    return{
      estado: estado,
      pagado: pagado,
    }
  }

  crearPerfil(data:any):any{
    return { mensaje: 'Registro Incluido',
    nombre: data.nombre,
    apellido: data.apellido,
    edad: data.edad }
  }
  modificarPerfil(data: any, id: string): any {
    return {
      mensaje: 'Perfil modificado',
      id: id,
      nombre: data.nombre,
      apellido: data.apellido,
      edad: data.edad,
    };
  }
  modificarEdad(data: any, id: string): any {
    return {
      mensaje: 'Edad modificada',
      id: id,
      nombre: 'Samuel',
      apellido: 'Jackson',
      edad: data.edad,
    };
  }
  eliminarPerfil(id:string) :any{
    return{
      mensaje: "Registro Eliminado",
      id:id,
      nombre:"Elphelt",
      apellido:"Ernzo",
      edad:50
    }
  }
}
