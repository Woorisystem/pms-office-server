export class UpdateMaterialDto {
  name?: string;
  quantity?: number;
  unit?: string;
  location?: string;
  note?: string;
  status?: 'available' | 'in-use' | 'damaged' | 'expired';
}
