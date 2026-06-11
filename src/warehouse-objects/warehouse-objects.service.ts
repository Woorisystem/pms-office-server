import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { WarehouseObject } from './entities/warehouse-object.entity';
import { Material } from './entities/material.entity';
import { CreateWarehouseObjectDto } from './dto/create-warehouse-object.dto';
import { UpdateWarehouseObjectDto } from './dto/update-warehouse-object.dto';
import { CreateMaterialDto } from './dto/create-material.dto';
import { UpdateMaterialDto } from './dto/update-material.dto';

@Injectable()
export class WarehouseObjectsService {
  constructor(
    @InjectRepository(WarehouseObject)
    private readonly warehouseObjectRepository: Repository<WarehouseObject>,
    @InjectRepository(Material)
    private readonly materialRepository: Repository<Material>,
  ) {}

  // ==================== Warehouse Object CRUD ====================

  /**
   * 모든 객체 조회
   */
  async findAll() {
    return this.warehouseObjectRepository.find({
      relations: { materials: true },
    });
  }

  /**
   * 특정 객체 조회
   */
  async findOne(id: string) {
    const warehouseObject = await this.warehouseObjectRepository.findOne({
      where: { id },
      relations: { materials: true },
    });

    if (!warehouseObject) {
      throw new NotFoundException(`Warehouse Object with ID ${id} not found`);
    }

    return warehouseObject;
  }

  /**
   * 객체 생성
   */
  async create(createWarehouseObjectDto: CreateWarehouseObjectDto) {
    const warehouseObject = this.warehouseObjectRepository.create(
      createWarehouseObjectDto,
    );
    return this.warehouseObjectRepository.save(warehouseObject);
  }

  /**
   * 객체 수정
   */
  async update(id: string, updateWarehouseObjectDto: UpdateWarehouseObjectDto) {
    const warehouseObject = await this.findOne(id);
    Object.assign(warehouseObject, updateWarehouseObjectDto);
    return this.warehouseObjectRepository.save(warehouseObject);
  }

  /**
   * 객체 삭제
   */
  async remove(id: string) {
    const warehouseObject = await this.findOne(id);
    return this.warehouseObjectRepository.remove(warehouseObject);
  }

  // ==================== Material CRUD ====================

  /**
   * 특정 객체의 모든 자재 조회
   */
  async getMaterialsByObject(warehouseObjectId: string) {
    await this.findOne(warehouseObjectId); // 객체 존재 확인

    return this.materialRepository.find({
      where: { warehouse_object_id: warehouseObjectId },
    });
  }

  /**
   * 자재 생성
   */
  async createMaterial(
    warehouseObjectId: string,
    createMaterialDto: CreateMaterialDto,
  ) {
    await this.findOne(warehouseObjectId); // 객체 존재 확인

    const material = this.materialRepository.create({
      ...createMaterialDto,
      warehouse_object_id: warehouseObjectId,
    });

    return this.materialRepository.save(material);
  }

  /**
   * 자재 수정
   */
  async updateMaterial(
    materialId: string,
    updateMaterialDto: UpdateMaterialDto,
  ) {
    const material = await this.materialRepository.findOne({
      where: { id: materialId },
    });

    if (!material) {
      throw new NotFoundException(`Material with ID ${materialId} not found`);
    }

    Object.assign(material, updateMaterialDto);
    return this.materialRepository.save(material);
  }

  /**
   * 자재 삭제
   */
  async removeMaterial(materialId: string) {
    const material = await this.materialRepository.findOne({
      where: { id: materialId },
    });

    if (!material) {
      throw new NotFoundException(`Material with ID ${materialId} not found`);
    }

    return this.materialRepository.remove(material);
  }

  /**
   * 자재 다중 생성 (여러 자재를 한 번에 추가)
   */
  async createManyMaterials(
    warehouseObjectId: string,
    createMaterialDtos: CreateMaterialDto[],
  ) {
    await this.findOne(warehouseObjectId); // 객체 존재 확인

    const materials = createMaterialDtos.map((dto) =>
      this.materialRepository.create({
        ...dto,
        warehouse_object_id: warehouseObjectId,
      }),
    );

    return this.materialRepository.save(materials);
  }
}
