// Compilar: Rode npx tsc no terminal. Isso vai ler o index.ts e criar um index.js.
// Executar: Rode node index.js para ver o resultado.
import { Cart } from "./model/cart.model.js";
import { Category } from "./model/category.model.js";
import { Product } from "./model/product.model.js";
import { User } from "./model/user.model.js";
const client = new User(1, "Jhon", "Jhon@email", "COSTUMER");
const client2 = new User(1, "Jhon", "Jhon@email", "ADMIN");
const tech = new Category(1, "Tech");
const cellphone = new Product(1, "Sansung 1", 1000, tech);
const headphone = new Product(2, "JBL", 200, tech);
const cart1 = new Cart();
cart1.addItem(cellphone, 1);
cart1.addItem(headphone, 2);
cart1.addItem(headphone, 1);
for (let i = 0; i < cart1.listItens.length; i++) {
    console.log("Cart products:", cart1.listItens[i]?.product);
    console.log("product quantity:", cart1.listItens[i]?.quantity + "\n");
}
console.log("Total of itens: " + cart1.getTotalItens());
console.log("Total price of the cart: " + cart1.getTotalPrice());
//# sourceMappingURL=index.js.map