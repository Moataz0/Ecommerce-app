import { CategoryItemProps } from "@/constants/types";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";

const CategoryItem = ({ item, isSelected, onPress }: CategoryItemProps) => {
  return (
    <TouchableOpacity onPress={onPress} className="mr-4 items-center">
      <View
        className={`w-14 h-14 mr-4 items-center justify-center rounded-full mb-2 ${isSelected ? "bg-primary" : "bg-surface"}`}
      >
        <Ionicons
          name={item.icon as any}
          size={24}
          color={isSelected ? "white" : "gray"}
        />
        <Text
          className={`text-xs font-medium ${isSelected ? "text-surface" : "text-secondary"}`}
        >
          {item.name}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

export default CategoryItem;
