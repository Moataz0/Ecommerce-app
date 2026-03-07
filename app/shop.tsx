import { dummyProducts } from "@/assets/assets";
import Header from "@/components/Header";
import ProductCard from "@/components/ProductCard";
import { COLORS } from "@/constants";
import { Product } from "@/constants/types";
import { Ionicons } from "@expo/vector-icons";
import React, { useEffect } from "react";
import {
    ActivityIndicator,
    FlatList,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Shop() {
  const [products, setProducts] = React.useState<Product[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [loadingMore, setLoadingMore] = React.useState(false);
  const [page, setPage] = React.useState(1);
  const [hasMore, setHasMore] = React.useState(true);

  const fetchProducts = async (pageNumber: number) => {
    if (pageNumber === 1) {
      setLoading(true);
    } else {
      setLoadingMore(true);
    }

    try {
      const start = (pageNumber - 1) * 10;
      const end = pageNumber * 10;
      const newProducts = dummyProducts.slice(start, end);

      if (pageNumber === 1) {
        setProducts(newProducts);
      } else {
        setProducts((prev) => [...prev, ...newProducts]);
      }

      setHasMore(end < dummyProducts.length);
      setPage(pageNumber);
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  useEffect(() => {
    fetchProducts(page);
  }, [page]);

  const loadMore = () => {
    if (hasMore && !loadingMore && !loading) {
      fetchProducts(page + 1);
      setLoadingMore(true);
      setPage((prev) => prev + 1);
      setLoadingMore(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-surface" edges={["top"]}>
      <Header title="Shop" showBack showCart />

      <View className="flex-row my-2 mb-3 mx-4 gap-2">
        {/* Search bar */}
        <View className="flex-1 flex-row bg-white rounded-xl border border-gray-100 items-center justify-center">
          <Ionicons
            name="search"
            size={20}
            className="ml-4"
            color={COLORS.secondary}
          />
          <TextInput
            placeholder="Search products..."
            returnKeyType="search"
            placeholderTextColor={COLORS.secondary}
            className="flex-1 ml-2 text-primary py-3 px-4"
          />
        </View>

        <TouchableOpacity className="bg-gray-800 w-12 h-10 mt-1 items-center justify-center rounded-xl">
          <Ionicons name="options-outline" size={24} color="white" />
        </TouchableOpacity>
      </View>

      {loading ? (
        <ActivityIndicator
          size="large"
          color={COLORS.primary}
          className="mt-10"
        />
      ) : (
        <FlatList
          data={products}
          keyExtractor={(item) => item._id}
          numColumns={2}
          columnWrapperStyle={{ justifyContent: "space-between", padding: 16 }}
          contentContainerStyle={{ paddingBottom: 100, padding: 16 }}
          renderItem={({ item }) => <ProductCard product={item} />}
          onEndReached={loadMore}
          onEndReachedThreshold={0.5}
          ListFooterComponent={
            loadingMore ? (
              <ActivityIndicator
                size="small"
                color={COLORS.primary}
                className="my-4"
              />
            ) : null
          }
          ListEmptyComponent={
            !loading && (
              <View className="flex-1 items-center justify-center py-20">
                <Text className="text-center text-secondary mt-10">
                  No products found.
                </Text>
              </View>
            )
          }
        />
      )}

      {/* Load more button */}
      {/* {!loading && hasMore && (
        <TouchableOpacity
          onPress={loadMore}
          className="py-3 px-6 bg-primary rounded-full items-center justify-center self-center mb-6"
        >
          {loadingMore ? (
            <ActivityIndicator size="small" color="white" />
          ) : (
            <Text className="text-white font-semibold">Load More</Text>
          )}
        </TouchableOpacity>
      )} */}
    </SafeAreaView>
  );
}
