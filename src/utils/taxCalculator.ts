export function calculateTax(
  price: number, category: string): number {
  let tax = 0.0475;
  if(category === "groceries"){
    tax = 0.03;
  }
  return price * tax; 
}