import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { WarehouseObjectsModule } from './warehouse-objects/warehouse-objects.module';
import { WarehouseObject } from './warehouse-objects/entities/warehouse-object.entity';
import { Material } from './warehouse-objects/entities/material.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: '192.168.0.75',
      port: 3306,
      username: 'root',
      password: 'smartpms1!',
      database: 'pms_office',
      entities: [WarehouseObject, Material],
      synchronize: true,
      logging: true,
    }),
    WarehouseObjectsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
