import products from "../../../../data/products.json";
import { Product } from "../../../../domain/product";
import useCartStore from "../../../../store/zustand/useCart";

export const useDetailProduct = (id: string) => {
  const { addToCart } = useCartStore();

  const product = products.find((product) => product.id === id) as Product;

  const handleAddToCart = () => {
    addToCart(product);
  };

  return { product, handleAddToCart };
};
