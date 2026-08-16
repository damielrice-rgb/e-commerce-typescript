import { calculateDiscount } from "../utils/discountCalculator";
import { calculateTax } from '../utils/taxCalculator'


// define product class

export class Product {
  id: number;
  title: string;
  category: string;
  price: number;
  discountPercentage: number;

// Make a constructor 

constructor(id: number, title: string, category: string, price: number, discountPercentage: number
){
this.id = id; this.title = title; this.category = category; this.price = price; this.discountPercentage = discountPercentage;

}

displayDetails(): string {
  return `Product: ${this.id}, Title: ${this.title}, Category: ${this.category}, Price: ${this.price}`
}

getPriceWithDiscount(): number{
  const discountAmount = calculateDiscount(this.price, this.discountPercentage);

  return this.price - discountAmount;
}

getTax(): number {
  return calculateTax(this.price, this.category);
}

}