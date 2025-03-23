import { Module } from '@nestjs/common';
import { sensorLecturasService } from './sensor-lecturas.service';
import { SensorLecturasController } from './sensor-lecturas.controller';

@Module({
  providers: [sensorLecturasService],
  controllers: [SensorLecturasController]
})
export class SensorLecturasModule {}
