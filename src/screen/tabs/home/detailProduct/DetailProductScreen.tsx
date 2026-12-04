import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { HomeStackParamList } from "../../../../navigation/types/home-types";
import { useDetailProduct } from "./useDetailProduct";
import { style } from "./DetailProductStyle";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

type DetailRouteProp = NativeStackScreenProps<HomeStackParamList, "HomeDetail">;

const DetailProductScreen = ({ route }: DetailRouteProp) => {
  const { productId } = route.params;
  const navigation = useNavigation();
  const product = useDetailProduct(productId);

  return (
    <SafeAreaView style={style.safeArea} edges={["top"]}>
      <ScrollView style={style.scrollView}>
        <View style={style.imageContainer}>
          <View style={style.backButton}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Ionicons name='arrow-back' size={24} color='black' />
            </TouchableOpacity>
          </View>

          <Image source={{ uri: product.thumbnail }} style={style.image} />
        </View>

        <View style={style.content}>
          <Text style={style.title}>{product.title}</Text>
          <Text style={style.price}>${product.price.toFixed(2)}</Text>
          <Text style={style.description}>{product.description}</Text>
          <TouchableOpacity style={style.addToCart} onPress={() => console.log("Add to Cart pressed")}>
            <Text style={style.addToCartText}>Agregar al carrito</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default DetailProductScreen;
