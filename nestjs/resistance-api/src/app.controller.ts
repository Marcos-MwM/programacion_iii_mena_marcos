import { Body, Controller, Get, Param, Patch, Post, Put, Query,Delete } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('health')
  getHealth() {
    return this.appService.getHealth();
  }

  @Post('registro/alumno')
  createRegistroAlumnos(): any {
    return this.appService.createRegistroAlumno();
  }

  @Get('usuario/:id')
  getUsuario(@Param('id') id: string): any {
    return this.appService.getUsuario(id);
  }

  @Get('ordenes')
  getOrdenes(
    @Query('estado') estado: string,
    @Query('pagado') pagado: string,
  ): any {
    return this.appService.getOrdenes(estado, pagado);
  }

  @Post('crear/perfil')
  crearPerfil(
    @Body() body: { nombre: string; apellido: string; edad: number },
  ): any {
    return this.appService.crearPerfil(body);
  }

  @Put('modificar/perfil/:id')
    modificarPerfil(
      @Param('id') id:string,
      @Body() body:{nombre: string; apellido: string; edad: number}
    ):any {
      return this.appService.modificarPerfil(body,id);
    }

   @Patch('modificar-edad/:id')
      modificarEdad(
        @Param('id') id: string,
        @Body() body: { edad: number },
      ): any {
        return this.appService.modificarEdad(body, id);
      }
    @Delete('borrar/perfil/:id')
    eliminarPerfil(
      @Param('id') id:string,
    ): any {
      return this.appService.eliminarPerfil(id);
    }
}