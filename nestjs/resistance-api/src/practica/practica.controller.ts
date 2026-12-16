import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { PracticaService } from './practica.service';

@Controller('practica')
export class PracticaController {
  constructor(private readonly practicaService: PracticaService) {}

  @Get('saludo/:nombre')
  saludo(@Param('nombre') nombre: string): any {
    return this.practicaService.saludar(nombre);
  }

  @Get('suma')
  suma(
    @Query('numero1') numero1: string,
    @Query('numero2') numero2: string,
  ): any {
    return this.practicaService.suma(numero1, numero2);
  }

  @Post('calculadora')
  calculadora(
    @Body() body: { operacion: string; numero1: number; numero2: number },
  ): any {
    return this.practicaService.calculadora(body);
  }

  @Get('tabla/:numero')
  tablaMultiplicar(
    @Param('numero') numero: string,
    @Query('hasta') hasta?: string,
  ): any {
    return this.practicaService.tablaMultiplicar(numero, hasta ? hasta : '10');
  }

  @Post('promedio')
  promedio(@Body() body: { numeros: number[] }): any {
    return this.practicaService.promedio(body.numeros);
  }



  @Get('area/:numero/:numero2')
  area(
    @Param('numero') numero: string,
    @Param('numero2') numero2: string,
  ): any {
    return this.practicaService.area(numero, numero2);
  }


  @Post('datos/estudiantes')
  promedioEstudiante(
    @Body()
    body: {
      nombre: string;
      apellido: string;
      edad: number;
      nota1: number;
      nota2: number;
      nota3: number;
    },
  ): any {
    return this.practicaService.promedioEstudiante(body);
  }

  @Get('fizzbuzz/:hasta')
  fizzBuzz(@Param('hasta') hasta: string): string[] {
    return this.practicaService.fizzBuzz(Number(hasta));
  }

  @Get('palindromo/:texto')
  esPalindromo(
    @Param('texto') texto: string,
  ): { original: string; normalizado: string; esPalindromo: boolean } {
    return this.practicaService.esPalindromo(texto);
  }
}
