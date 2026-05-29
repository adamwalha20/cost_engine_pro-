export type ProductStatus = 'Active' | 'Draft' | 'Archived';
export type MaterialCategory = 'Metals' | 'Plastics' | 'Chemicals' | 'Packaging';

export interface Product {
  id: string;
  sku: string;
  name: string;
  status: ProductStatus;
  category: string;
  base_cost: number;
  calculated_margin: number;
  target_margin: number;
  labor_cost: number;
  overhead_cost: number;
  created_at: string;
  updated_at: string;
}

export interface Material {
  id: string;
  code: string;
  name: string;
  category: MaterialCategory;
  unit_price: number;
  unit_of_measure: string;
  supplier: string;
  last_updated: string;
}

export interface Formula {
  id: string;
  product_id: string;
  version: string;
  is_active: boolean;
  total_material_cost: number;
}
