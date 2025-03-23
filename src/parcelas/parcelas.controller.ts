import { Controller, Get, Param } from '@nestjs/common';
import { ParcelasService } from './parcelas.service';

@Controller('parcelas')
export class ParcelasController {
  constructor(private readonly parcelasService: ParcelasService) {}

  @Get()
  async todas() {
    return this.parcelasService.obtenerTodas();
  }

  @Get(':id')
  async una(@Param('id') id: string) {
    return this.parcelasService.obtenerUna(Number(id));
  }
}
