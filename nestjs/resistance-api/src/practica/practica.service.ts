import { Injectable, BadRequestException } from '@nestjs/common';

@Injectable()
export class PracticaService {
  saludar(nombre: string): any {
    return {
      mensaje: 'Consulta Existosa',
      saludo: 'Hola estimado, ' + nombre,
    };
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
  calculadora(data: {
    operacion: string;
    numero1: number;
    numero2: number;
  }): any {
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

    return {
      mensaje: 'operación existosa',
      resultado: resultado ? resultado : 'Operación Imposible',
    };
  }
  tablaMultiplicar(
    numero: string,
    hasta: string,
  ): Array<{ expresion: string; resultado: number }> {
    const numeroNumber = Number(numero);
    const hastaNumber = Number(hasta);

    const tabla: Array<{ expresion: string; resultado: number }> = [];

    for (let i = 1; i <= hastaNumber; i++) {
      tabla.push({
        expresion: `${numeroNumber} x ${i}`,
        resultado: numeroNumber * i,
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
      mensaje: 'Promedio Total',
      promedio: resultado,
    };
  }

  area(numero: string, numero2: string): any {
    let baseNumber: number = Number(numero);
    let alturaNumber: number = Number(numero2);
    let resultado: number = (baseNumber * alturaNumber) / 2;
    return {
      mensaje: 'exitoso',
      resultado: resultado,
    };
  }

  promedioEstudiante(data: {
    nombre: string;
    apellido: string;
    edad: number;
    nota1: number;
    nota2: number;
    nota3: number;
  }): any {
    let resultado: number = 0;
    resultado = (data.nota1 + data.nota2 + data.nota3) / 3;
    return {
      mensaje: 'exitoso',
      nombre: data.nombre,
      apellido: data.apellido,
      edad: data.edad,
      resultado: resultado,
    };
  }


   estadisticas(numeros: number[]) {
    if (!Array.isArray(numeros) || numeros.length === 0) {
      throw new BadRequestException('Envía un arreglo "numeros" con al menos un valor');
    }
    if (numeros.some((n) => typeof n !== 'number' || Number.isNaN(n))) {
      throw new BadRequestException('Todos los elementos deben ser números');
    }

    const ordenados = [...numeros].sort((x, y) => x - y);
    const suma = numeros.reduce((acc, n) => acc + n, 0);
    const mitad = Math.floor(ordenados.length / 2);

    return {
      cantidad: numeros.length,
      suma,
      promedio: Number((suma / numeros.length).toFixed(2)),
      minimo: ordenados[0],
      maximo: ordenados[ordenados.length - 1],
      mediana: ordenados.length % 2 !== 0
        ? ordenados[mitad]
        : Number(((ordenados[mitad - 1] + ordenados[mitad]) / 2).toFixed(2)),
    };
  }

  fizzBuzz(hasta: number): string[] {
    if (!Number.isInteger(hasta) || hasta < 1 || hasta > 1000) {
      throw new BadRequestException(
        'El límite debe ser un entero entre 1 y 1000',
      );
    }

    const salida: string[] = [];
    for (let i = 1; i <= hasta; i++) {
      if (i % 15 === 0) salida.push('FizzBuzz');
      else if (i % 3 === 0) salida.push('Fizz');
      else if (i % 5 === 0) salida.push('Buzz');
      else salida.push(String(i));
    }
    return salida;
  }

  esPalindromo(texto: string): {
    original: string;
    normalizado: string;
    esPalindromo: boolean;
  } {
    if (typeof texto !== 'string' || texto.trim().length === 0) {
      throw new BadRequestException('Envía un texto válido');
    }

    const normalizado = texto
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/ñ/g, 'n')
      .replace(/[^a-z0-9]/g, '');

    const invertido = [...normalizado].reverse().join('');

    return { original: texto, normalizado, esPalindromo: normalizado === invertido };
  }


}
