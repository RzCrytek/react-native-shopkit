import { View, Text } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const DetailCategoryScreen = () => {
  const insets = useSafeAreaInsets();

  return (
    <View style={{ paddingTop: insets.top, paddingBottom: insets.bottom }}>
      <Text>DetailCategoryScreen</Text>
    </View>
  );
};
export default DetailCategoryScreen;
