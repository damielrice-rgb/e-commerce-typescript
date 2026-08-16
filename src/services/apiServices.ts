import { NetworkError, DataError } from '../utils/errorHandler';

const BASE_URL = "https://dummyjson.com/products";

interface ProductData {
  id: number;
  title: string;
  category: string;
  price: number;
  discountPercentage: number;
}

export async function fetchProducts() {
  const res = await fetch(`${BASE_URL}`);

  if(!res.ok) {
    throw new NetworkError("Failed to load products");
  }

  const data = await res.json();
  if(!data.products){
    throw new DataError("Product data is missing");
  }
  return data.products;
}

export async function loadProducts(): Promise<ProductData[]> {
  try {
    const products = await fetchProducts();

    console.log("Products from API:", products);

    return products;
  } catch (error) {
    console.log("Error:", error);
    throw error;

  }
}
