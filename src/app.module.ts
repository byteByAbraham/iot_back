import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ParcelasModule } from './parcelas/parcelas.module';
import { SensorLecturasModule } from './sensor-lecturas/sensor-lecturas.module';
import { PrismaModule } from './prisma/prisma.module';

@Module({
  imports: [PrismaModule, ParcelasModule, SensorLecturasModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
