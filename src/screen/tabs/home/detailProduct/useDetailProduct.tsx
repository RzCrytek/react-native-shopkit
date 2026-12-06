import { Alert } from "react-native";
import products from "../../../../data/products.json";
import { Product } from "../../../../domain/product";
import useCartStore from "../../../../store/zustand/useCart";

export const useDetailProduct = (id: string) => {
  const { cart, addToCart, updateQuantityCart } = useCartStore();

  const product = products.find((product) => product.id === id) as Product;

  const handleAddToCart = () => {
    const productInCart = cart.find((item) => item.id === product.id);

    if (productInCart) {
      updateQuantityCart(product.id, productInCart.quantity + 1);
    } else {
      addToCart({ ...product, quantity: 1 });
    }

    Alert.alert("Success", "Product added to cart successfully!");
  };

  return { product, handleAddToCart };
};
