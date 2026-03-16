import { type Category } from "./Category.model.ts";

export class Product {
    constructor(
        public id: number,
        public name: string,
        public price: number,
        public category: Category
    ) { }
}