import React, { useEffect, useState } from "react";
import { View, Text, ScrollView, Pressable } from "react-native";
import { useIsFocused } from "@react-navigation/native";
import { useRouter } from "expo-router";
import RemixIcon from "react-native-remix-icon";
import products from "../constants/products";
import ProductCard from "../components/ProductCard";
import * as cartStorage from "../storage/cartStorage";

export default function Index() {
  const router = useRouter();
  const [cartCount, setCartCount] = useState<number>(0);
  const isFocused = useIsFocused();

  useEffect(() => {
    const load = async () => {
      const cart = await cartStorage.getCart();
      setCartCount(cart.reduce((s, i) => s + i.quantity, 0));
    };
    if (isFocused) load();
  }, [isFocused]);

  const handleAdd = async (product: any) => {
    await cartStorage.addToCart(product);
    const cart = await cartStorage.getCart();
    setCartCount(cart.reduce((s, i) => s + i.quantity, 0));
  };

  return (
    <View className="flex-1 bg-neutral-950">
      <View className="px-5 pt-14 pb-4 bg-neutral-950 border-b border-neutral-800">
        <View className="flex-row items-center justify-between">
          <View>
            <Text className="text-[10px] tracking-widest font-semibold text-gray-300 uppercase mb-1">
              Welcome to Encarnacion Shop
            </Text>
            <Text className="text-3xl font-black text-white tracking-tight">
              Products
            </Text>
          </View>

          <Pressable
            onPress={() => router.push("/cart")}
            className="flex-row items-center gap-2 bg-white active:bg-gray-500 px-4 py-2.5 rounded-2xl">
            <View className="relative">
              <RemixIcon name="shopping-bag-3-line" size={20} color="#1a1a1a" />
              {cartCount > 0 && (
                <View className="absolute -top-2 -right-2 bg-red-300 rounded-full w-4 h-4 items-center justify-center">
                  <Text className="text-[9px] font-black text-black">
                    {cartCount}
                  </Text>
                </View>
              )}
            </View>
            <Text className="text-neutral-950 text-sm font-bold tracking-wide">
              Cart
            </Text>
          </Pressable>
        </View>
      </View>

      <View className="flex-row items-center justify-between px-5 py-3">
        <View className="flex-row items-center gap-1.5">
          <RemixIcon name="store-2-line" size={14} color="#a3a3a3" />
          <Text className="text-neutral-400 text-xs font-medium tracking-wide">
            {products.length} items available
          </Text>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 32, gap: 12 }}>
        {products.map((p) => (
          <ProductCard key={p.id} product={p} onAdd={() => handleAdd(p)} />
        ))}
      </ScrollView>
    </View>
  );
}

