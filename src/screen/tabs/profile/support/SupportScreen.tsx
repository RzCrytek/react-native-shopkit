import { View, Text } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const SupportScreen = () => {
  const insets = useSafeAreaInsets();

  return (
    <View style={{ paddingTop: insets.top, paddingBottom: insets.bottom }}>
      <Text>SupportScreen</Text>
    </View>
  );
};
export default SupportScreen;
