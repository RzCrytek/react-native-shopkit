import { View, Text, Button } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";

const CartSummaryScreen = () => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();

  return (
    <View style={{ paddingTop: insets.top, paddingBottom: insets.bottom }}>
      <Text>CartSummaryScreen</Text>

      <Button title='Proceed to Payment' onPress={() => navigation.navigate("cartPay")} />
    </View>
  );
};
export default CartSummaryScreen;
