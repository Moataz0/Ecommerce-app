import { BANNERS, dummyProducts } from "@/assets/assets";
import BannerSlider from "@/components/BannerSlider";
import CategoryItem from "@/components/CategoryItem";
import Header from "@/components/Header";
import ProductCard from "@/components/ProductCard";
import { CATEGORIES } from "@/constants";
import { Product } from "@/constants/types";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Home() {
  const router = useRouter();
  const categories = [{ id: "all", name: "All", icon: "grid" }, ...CATEGORIES];
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const fetchProducts = async () => {
    setProducts(dummyProducts);
    setLoading(false);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <SafeAreaView className="flex-1" edges={["top"]}>
      <Header title="Forever" showLogo showMenu showCart />

      {/* 🔥 Full-width Banner */}
      <BannerSlider banners={BANNERS} />

      {/* 📦 Page Content with margin */}
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="px-4 ">
          <Text className="font-bold text-lg my-4  text-primary">
            Categories
          </Text>

          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {categories.map((cat) => (
              <CategoryItem
                key={cat.id}
                item={cat}
                isSelected={cat.id === selectedCategory}
                onPress={() =>
                  router.push({
                    pathname: "/shop",
                    params: {
                      category: cat.id === "all" ? undefined : cat.name,
                    },
                  })
                }
              />
            ))}
          </ScrollView>
        </View>

        <View className="px-4 mt-6">
          <View className="flex-row justify-between items-center mb-4">
            <Text className="font-bold text-lg mb-4 text-primary">Popular</Text>
            <TouchableOpacity onPress={() => router.push("/shop")}>
              <Text className="font-bold text-lg mb-4 text-primary">
                See All
              </Text>
            </TouchableOpacity>
          </View>
          {loading ? (
            <ActivityIndicator size="large" color="#0000ff" className="my-10" />
          ) : (
            <View className="flex-row flex-wrap justify-between">
              {products.slice(0, 4).map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </View>
          )}
        </View>

        <View className="bg-gray-100 p-6 rounded-2xl mb-20 items-center">
          <Text className="text-2xl font-bold text-primary mb-2 text-center">
            Join our Newsletter
          </Text>

          <Text className="text-secondary text-center mb-4">
            for exclusive offers and updates! Sign up now to stay in the loop
            with the latest trends and special discounts. Don't miss out on our
            exciting promotions – subscribe today!
          </Text>
          <TouchableOpacity className="bg-primary px-6 py-3 rounded-full">
            <Text className="text-white font-bold">Subscribe Now</Text>
          </TouchableOpacity>
        </View>
        {/* 
        <View>
          <Text className="font-bold text-lg mb-4 text-primary px-4 mt-6">
            New Arrivals
          </Text>
          {loading ? (
            <ActivityIndicator size="large" color="#0000ff" className="my-10" />
          ) : (
            <View className="flex-row flex-wrap justify-between px-4">
              {products.slice(4, 8).map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </View>
          )}
        </View> */}
      </ScrollView>
    </SafeAreaView>
  );
}
