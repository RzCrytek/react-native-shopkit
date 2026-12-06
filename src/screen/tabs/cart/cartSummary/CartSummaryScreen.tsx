import { View, Text, FlatList, TouchableOpacity, ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { ProductCart } from "../../../../store/zustand/useCart";
import { Ionicons } from "@expo/vector-icons";
import { style } from "./CartSummaryStyle";
import useSummary from "./useSummary";

const CartSummaryScreen = () => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();

  const { cart, handleRemoveFromCart, clearCart } = useSummary();

  const renderItem = ({ item }: { item: ProductCart }) => (
    <View style={style.item}>
      <View>
        <View style={style.itemTitle}>
          <Text style={style.itemTitleText}>{item.title}</Text>
          <Text style={style.itemPriceText}>${item.price.toFixed(2)}</Text>
        </View>

        {/* <View style={style.itemQuantityContainer}>
          <TouchableOpacity onPress={() => updateQuantityCart(item.id, item.quantity - 1)} disabled={item.quantity <= 1}>
            <Ionicons name='remove' size={24} color='black' />
          </TouchableOpacity>

          <Text style={style.itemQuantityText}>{item.quantity}</Text>

          <TouchableOpacity onPress={() => updateQuantityCart(item.id, item.quantity + 1)} disabled={item.quantity >= 10}>
            <Ionicons name='add' size={24} color='black' />
          </TouchableOpacity>
        </View> */}

        <View style={style.itemQuantityContainer}>
          <Text style={style.itemQuantityText}>Cantidad:</Text>

          <View style={style.itemQuantity}>
            <Text style={style.itemQuantityText}>{item.quantity}</Text>
          </View>
        </View>
      </View>

      <View>
        <TouchableOpacity onPress={() => handleRemoveFromCart(item)}>
          <Ionicons name='trash-outline' size={24} color='red' />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <ScrollView style={{ paddingTop: insets.top, paddingBottom: insets.bottom }}>
      <Text style={style.title}>Cart Summary</Text>

      {cart.length > 0 ? (
        <View>
          <FlatList data={cart} keyExtractor={(item) => item.id} renderItem={renderItem} />

          <TouchableOpacity onPress={clearCart} style={{ marginTop: 16, alignItems: "center" }}>
            <Text style={style.clearCartText}>Limpiar Carrito</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <Text>Your cart is empty</Text>
      )}
    </ScrollView>
  );
};
export default CartSummaryScreen;
