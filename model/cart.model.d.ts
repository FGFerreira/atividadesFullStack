import { type Product } from "./product.model.js";
interface cartIten {
    product: Product;
    quantity: number;
}
export declare class Cart {
    listItens: cartIten[];
    constructor(listItens?: cartIten[]);
    addItem(product: Product, quantity: number): void;
    getTotalItens(): number;
    getTotalPrice(): number;
}
export {};
//# sourceMappingURL=cart.model.d.ts.map