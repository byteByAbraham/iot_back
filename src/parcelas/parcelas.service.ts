import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import axios from 'axios';

@Injectable()
export class ParcelasService {
  constructor(private readonly prisma: PrismaService) {}

  async obtenerTodas() {
    return this.prisma.parcela.findMany();
  }

  async obtenerUna(id: number) {
    return this.prisma.parcela.findUnique({
      where: { id },
    });
  }

  async obtenerEliminadas() {
    const todas = await this.prisma.parcela.findMany();

    const apiResponse = await axios.get('https://moriahmkt.com/iotapp/test/');
    const parcelasAPI = apiResponse.data.parcelas;
    const idsEnAPI = parcelasAPI.map((p: any) => p.id);

    const eliminadas = todas.filter((p) => !idsEnAPI.includes(p.id));
    return eliminadas;
  }
}
