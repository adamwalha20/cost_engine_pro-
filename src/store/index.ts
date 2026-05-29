import { create } from 'zustand';
import { Product, Material, Formula } from '../types';

interface AppState {
  products: Product[];
  materials: Material[];
  formulas: Formula[];
  setProducts: (products: Product[]) => void;
  setMaterials: (materials: Material[]) => void;
  setFormulas: (formulas: Formula[]) => void;
  addProduct: (product: Product) => void;
  updateProductPrice: (id: string, newPrice: number) => void;
}

export const useStore = create<AppState>((set) => ({
  products: [],
  materials: [],
  formulas: [],
  setProducts: (products) => set({ products }),
  setMaterials: (materials) => set({ materials }),
  setFormulas: (formulas) => set({ formulas }),
  addProduct: (product) => set((state) => ({ products: [...state.products, product] })),
  updateProductPrice: (id, newPrice) => set((state) => ({
    products: state.products.map(p => {
       if (p.id === id) {
           const calculated_margin = ((newPrice - p.base_cost) / newPrice) * 100;
           return { ...p, calculated_margin }; // In reality, we'd add 'selling_price' to the Product type
       }
       return p;
    })
  }))
}));
