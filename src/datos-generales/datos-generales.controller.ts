import { Controller, Get, Post, Body } from '@nestjs/common';
import { DatosGeneralesService } from './datos-generales.service';

@Controller('datos-generales')
export class DatosGeneralesController {
  constructor(private readonly service: DatosGeneralesService) {}

  @Post()
  crear(@Body() body: any) {
    return this.service.crear(body);
  }

  @Get('ultimo')
  obtenerUltimo() {
    return this.service.obtenerUltimo();
  }

  @Get()
  obtenerTodos() {
    return this.service.obtenerTodos();
  }
}
