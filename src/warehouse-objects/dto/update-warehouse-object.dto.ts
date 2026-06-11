export class UpdateWarehouseObjectDto {
  label?: string;
  category?: string;
  color?: string;
  size?: [number, number, number];
  preview?: string;
  position_x?: number;
  position_y?: number;
  position_z?: number;
  rotation_y?: number;
  zone?: string;
  display_category?: string;
  contents?: string;
  note?: string;
  status?: 'active' | 'inactive' | 'damaged';
}
