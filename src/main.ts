import './style.css'
import { Product } from './models/Product';
import { loadProducts } from './services/apiServices';
import { NetworkError, DataError } from './utils/errorHandler';
import { renderProducts } from './index'


loadProducts()
.then((products) => {

  const productObjects = products.map((product) => {
    return new Product (
      product.id,
      product.title,
      product.category,
      product.price,
      product.discountPercentage
    );
  });
  console.log("Products:", productObjects);
  renderProducts(productObjects);
})
.catch((error) => {
  if (error instanceof NetworkError) {
    console.log("Network problem:", error.message);
  } else if (error instanceof DataError){
    console.log("Data problem:", error.message);
  } else {
    console.log("Unknown error:", error);
  }
})