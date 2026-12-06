import { Alert } from "react-native";
import useCartStore, { ProductCart } from "../../../../store/zustand/useCart";

const useSummary = () => {
  const { cart, removeFromCart, clearCart } = useCartStore();

  const handleRemoveFromCart = (item: ProductCart) => {
    Alert.alert("Remove from cart", `Are you sure you want to remove ${item.title} from the cart?`, [
      { text: "Cancel", style: "cancel" },
      { text: "Remove", onPress: () => removeFromCart(item.id), style: "destructive" },
    ]);
  };

  return {
    cart,
    handleRemoveFromCart,
    clearCart,
  };
};
export default useSummary;
