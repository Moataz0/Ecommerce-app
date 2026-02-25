import React, { useEffect, useRef, useState } from "react";
import {
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from "react-native";

type Banner = {
  image: string;
  title: string;
  subtitle: string;
};

type Props = {
  banners: Banner[];
};

export default function BannerSlider({ banners }: Props) {
  const scrollRef = useRef<ScrollView>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const { width } = useWindowDimensions();

  useEffect(() => {
    const interval = setInterval(() => {
      const nextIndex =
        activeIndex === banners.length - 1 ? 0 : activeIndex + 1;

      scrollRef.current?.scrollTo({
        x: nextIndex * width,
        animated: true,
      });

      setActiveIndex(nextIndex);
    }, 4000);

    return () => clearInterval(interval);
  }, [activeIndex, banners.length]);

  return (
    <View className="w-full">
      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        scrollEventThrottle={16}
        onMomentumScrollEnd={(e) => {
          const index = Math.round(e.nativeEvent.contentOffset.x / width);
          setActiveIndex(index);
        }}
        className="w-full h-48"
      >
        {banners.map((banner, index) => (
          <View
            key={index}
            style={{ width }}
            className="relative h-48 overflow-hidden"
          >
            <Image
              source={{ uri: banner.image }}
              className="w-full h-full"
              resizeMode="cover"
            />

            {/* Overlay */}
            <View className="absolute inset-0 bg-black/40" />

            {/* Content */}
            <View className="absolute bottom-5 left-5 z-10">
              <Text className="text-white font-bold text-2xl">
                {banner.title}
              </Text>
              <Text className="text-white text-sm">{banner.subtitle}</Text>

              <TouchableOpacity className="mt-3 bg-white px-4 py-2 rounded-full self-start">
                <Text className="text-primary font-bold text-xs">Get Now</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Dots */}
      <View className="flex-row justify-center my-3">
        {banners.map((_, i) => (
          <View
            key={i}
            className={`h-2 w-2 rounded-full mx-1 ${
              i === activeIndex ? " bg-primary" : "bg-gray-300"
            }`}
            style={{ width: i === activeIndex ? 24 : 8 }}
          />
        ))}
      </View>
    </View>
  );
}
