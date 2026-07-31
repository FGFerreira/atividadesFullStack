import { type Product } from "./Product.model.js"

interface CartItem {
    product: Product,
    quantity: number
}

export class Cart {
    constructor(public listItens: CartItem[] = []) { }

    addItem(product: Product, quantity: number): void {

        const productExists = this.listItens.some(item => item.product.id === product.id);

        if (productExists) {
            this.listItens = this.listItens.map(item =>
                item.product.id === product.id
                    ? { ...item, quantity: item.quantity + quantity }
                    : item
            );
        } else {
            this.listItens.push({ product, quantity });
        }
    }

    updateQuantity(productId: number, quantity: number): void {
        if (quantity <= 0) {
            this.removeItem(productId);
            return;
        }
        this.listItens = this.listItens.map(item =>
            item.product.id === productId
                ? { ...item, quantity }
                : item
        );
    }

    removeItem(productId: number): void {
        this.listItens = this.listItens.filter(item => item.product.id !== productId);
    }

    clearCart(): void {
        this.listItens = [];
    }

    get totalItems(): number {
        return this.listItens.reduce((total, item) => total + item.quantity, 0);
    }

    get totalPrice(): number {
        return this.listItens.reduce((total, item) => total + (item.product.price * item.quantity), 0);
    }
}