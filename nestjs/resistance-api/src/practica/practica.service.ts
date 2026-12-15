import { Injectable , BadRequestException} from '@nestjs/common';

@Injectable()
export class PracticaService {
    saludar(nombre:string): any{
        return {
            "mensaje": "Consulta Existosa",
            "saludo": "Hola estimado, " + nombre
        }
    }
    suma(numero1: string, numero2: string): any {
    const a = Number(numero1);
    const b = Number(numero2);
    return {
      numero1: a,
      numero2: b,
      resultado: a + b,
    };
  }
    calculadora(data: { operacion: string; numero1: number; numero2: number }): any {
    const a = Number(data.numero1);
    const b = Number(data.numero2);
    const operacion = String(data.operacion).toLowerCase();
    let resultado: number | null = null;

    switch (operacion) {
      case 'suma':
        resultado = a + b;
        break;
      case 'resta':
        resultado = a - b;
        break;
      case 'multiplicacion':
        resultado = a * b;
        break;
      case 'division':
        if (b === 0) {
          throw new BadRequestException('No se puede dividir entre 0');
        }
        resultado = a / b;
        break;
      default:
        throw new BadRequestException(
          'Operacion invalida. Use: suma, resta, multiplicacion o division',
        );
    }

    return { mensaje:"operación existosa", resultado: resultado ? resultado : "Operación Imposible"};
  }
    tablaMultiplicar(numero: string, hasta: string): Array<{ expresion: string; resultado: number }> {
        const numeroNumber = Number(numero);
        const hastaNumber = Number(hasta);

        const tabla: Array<{ expresion: string; resultado: number }> = [];

        for (let i = 1; i <= hastaNumber; i++) {
            tabla.push({
                expresion: `${numeroNumber} x ${i}`,
                resultado: numeroNumber * i
            });
        }

        return tabla;
    }
    promedio(numeros: number[]): any {
        let sumar: number = 0;

        for (let i = 0; i < numeros.length; i++) {
            sumar += numeros[i];
        }

        let resultado: number = sumar / numeros.length;

        return {
            mensaje: "Promedio Total",
            promedio: resultado
        };
    }

    area(numero: string, numero2: string): any {
        let baseNumber : number = Number(numero);
        let alturaNumber : number = Number(numero2);
        let resultado : number = (baseNumber * alturaNumber)/2;
        return {
            mensaje : "exitoso",
            resultado : resultado
        }
}
}