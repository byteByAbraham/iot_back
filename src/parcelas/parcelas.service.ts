import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ParcelasService {
  constructor(private prisma: PrismaService) {}

  async obtenerTodas() {
    return this.prisma.parcela.findMany({
      include: { lecturas: true },
    });
  }

  async obtenerUna(id: number) {
    return this.prisma.parcela.findUnique({
      where: { id },
      include: { lecturas: true },
    });
  }
}
