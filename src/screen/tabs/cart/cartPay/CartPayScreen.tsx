import { View, Text } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const CartPayScreen = () => {
  const insets = useSafeAreaInsets();

  return (
    <View style={{ paddingTop: insets.top, paddingBottom: insets.bottom }}>
      <Text>CartPayScreen</Text>
    </View>
  );
};
export default CartPayScreen;
