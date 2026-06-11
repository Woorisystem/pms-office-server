import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Material } from './material.entity';

@Entity('warehouse_objects')
export class WarehouseObject {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  label: string;

  @Column()
  category: string;

  @Column('text')
  color: string;

  @Column({
    type: 'text',
    nullable: true,
    transformer: {
      to: (value: [number, number, number]) =>
        value ? JSON.stringify(value) : '[1,1,1]',
      from: (value: string) => {
        if (!value) return [1, 1, 1];
        try {
          return JSON.parse(value);
        } catch {
          return [1, 1, 1];
        }
      },
    },
  })
  size: [number, number, number]; // [width, height, depth]

  @Column()
  preview: string;

  @Column('double')
  position_x: number;

  @Column('double')
  position_y: number;

  @Column('double')
  position_z: number;

  @Column({ type: 'double', default: 0 })
  rotation_y: number;

  @Column({ nullable: true })
  zone: string; // 구역 (예: "창고 A구역")

  @Column({ nullable: true })
  display_category: string; // 사용자 분류 (예: "금속 선반")

  @Column({ nullable: true })
  contents: string; // 내용물 (예: "주차면 150ea 구역등 150ea")

  @Column({ nullable: true })
  note: string;

  @Column({ default: 'active' })
  status: 'active' | 'inactive' | 'damaged';

  @OneToMany(() => Material, (material) => material.warehouseObject, {
    cascade: true,
    eager: true,
  })
  materials: Material[];

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}
