import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { WarehouseObject } from './entities/warehouse-object.entity';
import { Material } from './entities/material.entity';
import { WarehouseObjectsService } from './warehouse-objects.service';
import { WarehouseObjectsController } from './warehouse-objects.controller';

@Module({
  imports: [TypeOrmModule.forFeature([WarehouseObject, Material])],
  controllers: [WarehouseObjectsController],
  providers: [WarehouseObjectsService],
  exports: [WarehouseObjectsService],
})
export class WarehouseObjectsModule {}
