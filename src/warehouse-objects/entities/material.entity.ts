import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { WarehouseObject } from './warehouse-object.entity';

@Entity('materials')
export class Material {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string; // 자재명 (예: "스테인레스 볼트")

  @Column()
  quantity: number; // 수량

  @Column({ nullable: true })
  unit: string; // 단위 (예: "개", "box", "kg")

  @Column({ nullable: true })
  location: string; // 위치

  @Column({ nullable: true })
  note: string; // 비고

  @Column({ default: 'available' })
  status: 'available' | 'in-use' | 'damaged' | 'expired';

  @ManyToOne(() => WarehouseObject, (obj) => obj.materials, {
    onDelete: 'CASCADE',
  })
  warehouseObject: WarehouseObject;

  @Column()
  warehouse_object_id: string;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}
