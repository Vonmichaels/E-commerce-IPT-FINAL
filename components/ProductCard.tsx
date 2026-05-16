import React from "react";
import { View, Text, Image, Pressable } from "react-native";
import RemixIcon from "react-native-remix-icon";

type Props = {
  product: { id: string; name: string; price: number; image?: string };
  onAdd: () => void;
};

export default function ProductCard({ product, onAdd }: Props) {
  return (
    <View className="flex-row items-center bg-neutral-900 border border-neutral-800 rounded-2xl p-3 mb-3 gap-3">
      {product.image ? (
        <Image
          source={{ uri: product.image }}
          className="w-20 h-20 rounded-xl"
          resizeMode="cover"
        />
      ) : (
        <View className="w-20 h-20 rounded-xl bg-neutral-800 items-center justify-center">
          <RemixIcon name="image-line" size={28} color="#525252" />
        </View>
      )}

      <View className="flex-1 gap-1">
        <Text className="text-white font-bold text-sm leading-snug" numberOfLines={2}>
          {product.name}
        </Text>
        <Text className="text-white font-black text-base">
          ₱{product.price.toFixed(2)}
        </Text>
      </View>

      <Pressable
        onPress={onAdd}
        className="w-9 h-9 rounded-full bg-white active:bg-gray-400 items-center justify-center">
        <RemixIcon name="add-line" size={20} color="#8b8f94" />
      </Pressable>
    </View>
  );
}
