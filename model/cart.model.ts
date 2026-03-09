import { type Product } from "./product.model.js"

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

    getTotalItens(): number {
        let totalItens: number = 0;
        for (const item of this.listItens) {
            totalItens += item.quantity
        }

        return totalItens;
    }

    getTotalPrice(): number {
        let totalPrice: number = 0;
        for (const item of this.listItens) {
            totalPrice += item.product.price * item.quantity
        }

        return totalPrice;
    }
}