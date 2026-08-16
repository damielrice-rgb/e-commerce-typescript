import { Product } from './models/Product';
import { calculateTax } from './utils/taxCalculator';

export function renderProducts(products: Product[]){
   document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <section id="center">
  
    <div class="flex flex-col items-center justify-center min-h-screen bg-slate-900">
  
     <h1 class="text-4xl text-white">E Commerce</h1>
     <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
  
     ${products.map((product) => {
  
      const discountedPrice = product.getPriceWithDiscount();
      const tax = calculateTax(discountedPrice, product.category);
      const finalPrice = discountedPrice + tax;
  
      return `
      <div class="bg-white p-6 rounded-lg">
      <h2 class="text-xl font-bold">${product.title}</h2>
      <p>Category: ${product.category}</p>
      <p>Original Price: $${product.price.toFixed(2)}</p>
      <p>Discounted Price: $${discountedPrice.toFixed(2)}</p>
      <p>Tax: $${tax.toFixed(2)}</p>
      <p class="font-bold">Final Price: $${finalPrice.toFixed(2)}</p>
      </div>`;
     }).join("")}
    </div>
     </div>
   </section>
  `;
}