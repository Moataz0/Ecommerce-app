import { COLORS } from "@/constants";
import { HeaderProps } from "@/constants/types";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";

const Header = ({
  title,
  showBack,
  showSearch,
  showCart,
  showMenu,
  showLogo,
}: HeaderProps) => {
  const router = useRouter();
  const { itemCount } = { itemCount: 3 }; // Replace with actual cart item count from state or context
  return (
    <View className="h-14 bg-white justify-center px-4">
      {/* Left */}
      <View className="absolute left-4 flex-row items-center">
        {showBack && (
          <TouchableOpacity onPress={() => router.back()} className="mr-3">
            <Ionicons name="arrow-back" size={24} color={COLORS.primary} />
          </TouchableOpacity>
        )}

        {showMenu && (
          <TouchableOpacity
            onPress={() => {
              /* TODO: open drawer/menu */
            }}
          >
            <Ionicons name="menu-outline" size={28} color={COLORS.primary} />
          </TouchableOpacity>
        )}
      </View>

      {/* Center */}
      <View className="items-center">
        {showLogo ? (
          <Image
            source={require("@/assets/logo.png")}
            className="h-6 w-32"
            resizeMode="contain"
          />
        ) : (
          title && (
            <Text className="text-lg font-bold text-primary">{title}</Text>
          )
        )}
      </View>

      {/* Right */}
      <View className="absolute right-4 flex-row items-center gap-4">
        {showSearch && (
          <TouchableOpacity onPress={() => router.push("/search")}>
            <Ionicons name="search-outline" size={24} color={COLORS.primary} />
          </TouchableOpacity>
        )}

        {showCart && (
          <TouchableOpacity onPress={() => router.push("/(tabs)/cart")}>
            <View className="relative">
              <Ionicons name="bag-outline" size={24} color={COLORS.primary} />
              <View className="absolute -top-1 -right-1 bg-accent rounded-full w-4 h-4 items-center justify-center">
                <Text className="text-white text-[10px] font-bold">
                  {itemCount}
                </Text>
              </View>
            </View>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

export default Header;
