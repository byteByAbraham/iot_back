import { Injectable } from '@nestjs/common';
import axios from 'axios';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class sensorLecturasService {

  constructor(private prisma: PrismaService) {}

  async cargarDatosDesdeAPI() {

    const response = await axios.get('https://moriahmkt.com/iotapp/');
    const data = response.data.parcelas;

    for (const parcela of data) {

      const existente = await this.prisma.parcela.upsert({
        
        where: { id: parcela.id },

        update: {},
        create: {

          id: parcela.id,
          nombre: parcela.nombre,
          ubicacion: parcela.ubicacion,
          responsable: parcela.responsable,
          tipo_cultivo: parcela.tipo_cultivo,
          latitud: parcela.latitud,
          longitud: parcela.longitud,
          ultimo_riego: new Date(parcela.ultimo_riego),
        },
      });

      const ultima = await this.prisma.sensorLectura.findFirst({
        where: { parcelaId: parcela.id },
        orderBy: { fecha: 'desc' },
      });

      const nuevaLectura = {
        parcelaId: parcela.id,
        temperatura: parcela.sensor.temperatura,
        humedad: parcela.sensor.humedad,
        lluvia: parcela.sensor.lluvia,

        sol: parcela.sensor.sol,
        fecha: new Date(parcela.ultimo_riego),
        hora: new Date(parcela.ultimo_riego).toLocaleTimeString(),
      };

      const datosCambiaron =

        !ultima ||
        ultima.temperatura !== nuevaLectura.temperatura ||
        ultima.humedad !== nuevaLectura.humedad ||
        ultima.lluvia !== nuevaLectura.lluvia ||

        ultima.sol !== nuevaLectura.sol;

      if (datosCambiaron) {

        await this.prisma.sensorLectura.create({ data: nuevaLectura });
      }
    }
  }

  async obtenerLecturas() {

    return this.prisma.sensorLectura.findMany({

      include: { parcela: true },
      orderBy: { fecha: 'desc' },
    });
  }
}
