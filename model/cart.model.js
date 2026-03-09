import {} from "./product.model.js";
export class Cart {
    listItens;
    constructor(listItens = []) {
        this.listItens = listItens;
    }
    addItem(product, quantity) {
        const isOnTheCart = this.listItens.find(item => item.product.id === product.id);
        if (isOnTheCart) {
            isOnTheCart.quantity += quantity;
        }
        else {
            this.listItens.push({ product, quantity });
        }
    }
    getTotalItens() {
        let totalItens = 0;
        for (const item of this.listItens) {
            totalItens += item.quantity;
        }
        return totalItens;
    }
    getTotalPrice() {
        let totalPrice = 0;
        for (const item of this.listItens) {
            totalPrice += item.product.price * item.quantity;
        }
        return totalPrice;
    }
}
//# sourceMappingURL=cart.model.js.map