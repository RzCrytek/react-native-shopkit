import { View, Text } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const ListCategoriesScreen = () => {
  const insets = useSafeAreaInsets();

  return (
    <View style={{ paddingTop: insets.top, paddingBottom: insets.bottom }}>
      <Text>ListCategoriesScreen</Text>
    </View>
  );
};

export default ListCategoriesScreen;
