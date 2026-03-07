import { dummyProducts } from "@/assets/assets";
import { COLORS } from "@/constants";
import { Product } from "@/constants/types";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import {
    ActivityIndicator,
    Image,
    Text,
    TouchableOpacity,
    useWindowDimensions,
    View,
} from "react-native";
import { ScrollView } from "react-native-gesture-handler";
import { SafeAreaView } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";

const ProductDetails = () => {
  const { id } = useLocalSearchParams();
  const [loading, setLoading] = React.useState(true);
  const router = useRouter();
  const [product, setProduct] = React.useState<Product | null>(null);
  const { width } = useWindowDimensions();
  const { wishlist, toggleWishlist, isInWishlist } = useWishlist();
  const [selectSize, setSelectSize] = React.useState<string | null>(null);
  const [activeImage, setActiveImage] = React.useState(0);
  const { addToCart, cartItems, itemCount } = useCart();

  const fetchProduct = async () => {
    const found = dummyProducts.find((item) => item._id === id);
    setProduct(found ?? null);
    setLoading(false);
  };

  React.useEffect(() => {
    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center">
        <ActivityIndicator size="large" color={COLORS.primary} />
      </SafeAreaView>
    );
  }

  if (!product) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center">
        <Text className="text-lg font-medium">Product not found</Text>
      </SafeAreaView>
    );
  }

  const isLiked = isInWishlist(product._id);

  const handleAddToCart = async () => {
    if (!selectSize) {
      Toast.show({
        type: "info",
        text1: "Please select a size",
        text2: "You need to select a size before adding to cart.",
      });
      return;
    }
    await addToCart(product, selectSize || "");
    router.push("/(tabs)/cart");
  };
  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
        <View className="relative bg-gray-100 mb-6 h-[450px]">
          <ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            scrollEventThrottle={16}
            onScroll={(e) => {
              const slide = Math.ceil(
                e.nativeEvent.contentOffset.x /
                  e.nativeEvent.layoutMeasurement.width,
              );
              setActiveImage(slide);
            }}
          >
            {product.images?.map((img, index) => (
              <Image
                key={index}
                source={{ uri: img }}
                // className="w-full h-96 object-cover"
                style={{ width: width, height: 450 }}
                resizeMode="cover"
              />
            ))}
          </ScrollView>

          <View className="absolute bottom-4 left-0 right-0 flex-row justify-center my-3">
            {product.images?.map((_, i) => (
              <View
                key={i}
                className={`h-2 w-2 rounded-full mx-1 ${
                  i === activeImage ? " bg-primary" : "bg-gray-300"
                }`}
                style={{ width: i === activeImage ? 24 : 8 }}
              />
            ))}
          </View>
        </View>
      </ScrollView>

      {/* toggle wishlist*/}
      <View className="absolute top-16 left-4 right-4 flex-row items-center justify-between z-10">
        <TouchableOpacity
          onPress={() => router.back()}
          className="w-10 h-10 rounded-full bg-white/80 items-center justify-center"
        >
          <Ionicons name="arrow-back" size={24} color={COLORS.primary} />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => toggleWishlist(product)}
          className="w-10 h-10 bg-white/80 rounded-full items-center justify-center"
        >
          <Ionicons
            name={isLiked ? "heart" : "heart-outline"}
            size={24}
            color={isLiked ? COLORS.accent : COLORS.primary}
          />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
        <View className="px-4">
          <View className="flex-row justify-between items-start mb-2">
            <Text className="text-2xl font-bold mb-2 text-primary flex-1 mr-4">
              {product.name}
            </Text>

            <View className="flex-row justify-end items-center mb-2">
              <Ionicons name="star" size={16} color={COLORS.accent} />
              <Text className="text-sm text-gray-600 ml-1">4.5</Text>
              <Text className="text-xs text-secondary ml-1">(85)</Text>
            </View>
          </View>
          <Text className="text-primary text-xl font-semibold mb-4">
            ${product.price.toFixed(2)}
          </Text>

          {product.sizes && product.sizes.length > 0 && (
            <>
              <Text className="text-primary mb-2 font-bold">Select Size</Text>
              <View className="flex-row mb-6">
                {product.sizes.map((size) => (
                  <TouchableOpacity
                    key={size}
                    onPress={() => setSelectSize(size)}
                    className={`px-4 py-2 mr-3 mb-3 border items-center justify-center rounded-full ${
                      selectSize === size
                        ? "bg-primary border-primary"
                        : "bg-white border-gray-300"
                    }`}
                  >
                    <Text
                      className={`text-sm font-medium ${
                        selectSize === size ? "text-white" : "text-gray-700"
                      }`}
                    >
                      {size}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </>
          )}
          <Text className="text-base font-bold text-primary mb-2">
            Description
          </Text>
          <Text className="text-secondary leading-6 mb-6">
            {product.description}
          </Text>
        </View>
      </ScrollView>

      {/* Add to cart button */}
      <View className="absolute bottom-6 left-0 flex-row justify-center items-center right-0 px-4 py-3 bg-white border-t border-gray-100">
        <TouchableOpacity
          onPress={handleAddToCart}
          className="w-4/5 bg-primary flex-row items-center justify-center py-4 rounded-full shadow-lg mx-auto"
        >
          <Ionicons name="bag-outline" size={20} color="#fff" />
          <Text className="text-white font-bold text-lg ml-2">Add to Cart</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => router.push("/(tabs)/cart")}
          className="w-1/5 py-3 flex-row items-center justify-center relative"
        >
          <Ionicons name="cart-outline" size={24} />
          <View className="absolute top-2 right-6 size-4 z-10  bg-black rounded-full items-center justify-center">
            <Text className="text-white text-[9px]">{itemCount}</Text>
          </View>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default ProductDetails;
