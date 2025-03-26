import { Injectable } from '@nestjs/common';
import axios from 'axios';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class SensorLecturasService {
  constructor(private prisma: PrismaService) {}

  async cargarDatosDesdeAPI() {
    const response = await axios.get('https://moriahmkt.com/iotapp/test/');
    const apiData = response.data;
    const data = apiData.parcelas;

    const fechaLectura = new Date(`${apiData.fecha}T${apiData.hora}`);

    // ✅ 1. Guardar los datos generales (cards)
    await this.prisma.datosGenerales.create({
      data: {
        temperatura: apiData.sensores.temperatura,
        humedad: apiData.sensores.humedad,
        lluvia: apiData.sensores.lluvia,
        sol: apiData.sensores.sol,
      },
    });

    // ✅ 2. Procesar las parcelas como ya hacías
    for (const parcela of data) {
      await this.prisma.parcela.upsert({
        where: { id: parcela.id },
        update: {},
        create: {
          id: parcela.id,
          nombre: parcela.nombre,
          ubicacion: parcela.ubicacion,
          responsable: parcela.responsable,
          tipo_cultivo: parcela.tipo_cultivo,
          latitud: parseFloat(parcela.latitud),
          longitud: parseFloat(parcela.longitud),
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
