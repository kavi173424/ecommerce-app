import { Product } from './product.model';
export interface CartItem {
   id?: number;
   productId: number;
   userId: number;
   quantity: number;
   product?: Product;
}