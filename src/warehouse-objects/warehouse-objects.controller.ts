import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Delete,
  Param,
} from '@nestjs/common';
import { WarehouseObjectsService } from './warehouse-objects.service';
import { CreateWarehouseObjectDto } from './dto/create-warehouse-object.dto';
import { UpdateWarehouseObjectDto } from './dto/update-warehouse-object.dto';
import { CreateMaterialDto } from './dto/create-material.dto';
import { UpdateMaterialDto } from './dto/update-material.dto';

@Controller('warehouse-objects')
export class WarehouseObjectsController {
  constructor(
    private readonly warehouseObjectsService: WarehouseObjectsService,
  ) {}

  // ==================== Warehouse Object Endpoints ====================

  /**
   * GET /warehouse-objects
   * 모든 객체 조회
   */
  @Get()
  findAll() {
    return this.warehouseObjectsService.findAll();
  }

  /**
   * GET /warehouse-objects/:id
   * 특정 객체 조회
   */
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.warehouseObjectsService.findOne(id);
  }

  /**
   * POST /warehouse-objects
   * 새 객체 생성
   */
  @Post()
  create(@Body() createWarehouseObjectDto: CreateWarehouseObjectDto) {
    return this.warehouseObjectsService.create(createWarehouseObjectDto);
  }

  /**
   * PATCH /warehouse-objects/:id
   * 객체 수정
   */
  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateWarehouseObjectDto: UpdateWarehouseObjectDto,
  ) {
    return this.warehouseObjectsService.update(id, updateWarehouseObjectDto);
  }

  /**
   * DELETE /warehouse-objects/:id
   * 객체 삭제
   */
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.warehouseObjectsService.remove(id);
  }

  // ==================== Material Endpoints ====================

  /**
   * GET /warehouse-objects/:objectId/materials
   * 특정 객체의 모든 자재 조회
   */
  @Get(':objectId/materials')
  getMaterials(@Param('objectId') objectId: string) {
    return this.warehouseObjectsService.getMaterialsByObject(objectId);
  }

  /**
   * POST /warehouse-objects/:objectId/materials
   * 자재 추가
   */
  @Post(':objectId/materials')
  createMaterial(
    @Param('objectId') objectId: string,
    @Body() createMaterialDto: CreateMaterialDto,
  ) {
    return this.warehouseObjectsService.createMaterial(
      objectId,
      createMaterialDto,
    );
  }

  /**
   * POST /warehouse-objects/:objectId/materials/batch
   * 여러 자재 한 번에 추가
   */
  @Post(':objectId/materials/batch')
  createManyMaterials(
    @Param('objectId') objectId: string,
    @Body() createMaterialDtos: CreateMaterialDto[],
  ) {
    return this.warehouseObjectsService.createManyMaterials(
      objectId,
      createMaterialDtos,
    );
  }

  /**
   * PATCH /warehouse-objects/materials/:materialId
   * 자재 수정
   */
  @Patch('materials/:materialId')
  updateMaterial(
    @Param('materialId') materialId: string,
    @Body() updateMaterialDto: UpdateMaterialDto,
  ) {
    return this.warehouseObjectsService.updateMaterial(
      materialId,
      updateMaterialDto,
    );
  }

  /**
   * DELETE /warehouse-objects/materials/:materialId
   * 자재 삭제
   */
  @Delete('materials/:materialId')
  removeMaterial(@Param('materialId') materialId: string) {
    return this.warehouseObjectsService.removeMaterial(materialId);
  }
}
