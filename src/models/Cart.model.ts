import { type Product } from "./Product.model.js"

interface cartIten {
    product: Product,
    quantity: number
}

export class Cart {
    constructor(public listItens: cartIten[] = []) { }

    addItem(product: Product, quantity: number): void {

        const isOnTheCart = this.listItens.find(item => item.product.id === product.id);

        if (isOnTheCart) {
            isOnTheCart.quantity += quantity;
        } else {
            this.listItens.push({ product, quantity });
        }
    }

    get totalItems(): number {
        return this.listItens.reduce((total, item) => total + item.quantity, 0);
    }

    get totalPrice(): number {
        return this.listItens.reduce((total, item) => total + (item.product.price * item.quantity), 0);
    }
}