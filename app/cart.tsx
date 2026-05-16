import React, { useEffect, useState } from "react";
import { View, Text, ScrollView, Image, Pressable } from "react-native";
import { useRouter } from "expo-router";
import RemixIcon from "react-native-remix-icon";
import * as cartStorage from "../storage/cartStorage";

export default function Cart() {
  const router = useRouter();
  const [items, setItems] = useState<cartStorage.CartItem[]>([]);

  useEffect(() => {
    const load = async () => {
      const c = await cartStorage.getCart();
      setItems(c);
    };
    load();
  }, []);

  const refresh = async () => setItems(await cartStorage.getCart());

  const inc = async (id: string) => {
    const it = items.find((i) => i.id === id);
    if (!it) return;
    await cartStorage.updateQuantity(id, it.quantity + 1);
    await refresh();
  };

  const dec = async (id: string) => {
    const it = items.find((i) => i.id === id);
    if (!it) return;
    await cartStorage.updateQuantity(id, it.quantity - 1);
    await refresh();
  };

  const remove = async (id: string) => {
    await cartStorage.removeFromCart(id);
    await refresh();
  };

  const clear = async () => {
    await cartStorage.clearCart();
    await refresh();
  };

  const total = items.reduce((s, i) => s + i.price * i.quantity, 0);

  return (
    <View className="flex-1 bg-white">
      <View className="px-5 pt-14 pb-4 bg-neutral-950 border-b border-neutral-800 flex-row items-center justify-between">
        <Pressable
          onPress={() => router.back()}
          className="flex-row items-center gap-1.5 active:opacity-60"
        >
          <RemixIcon name="arrow-left-line" size={20} color="#f59e0b" />
          <Text className="text-gray-500 text-sm font-semibold">Back</Text>
        </Pressable>

        <View>
          <Text className="text-[10px] tracking-widest font-semibold text-gray-500 uppercase text-center mb-1">
            My Order
          </Text>
          <Text className="text-2xl font-black text-white tracking-tight">
            Cart
          </Text>
        </View>

        <Pressable
          onPress={clear}
          className="flex-row items-center gap-1.5 active:opacity-60">
          <RemixIcon name="delete-bin-6-line" size={18} color="#d67878" />
          <Text className="text-red-300 text-sm font-semibold">Clear</Text>
        </Pressable>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 16, paddingBottom: 120, gap: 12 }}>
        {items.length === 0 ? (
          <View className="items-center justify-center pt-24 gap-4">
            <RemixIcon name="shopping-bag-3-line" size={56} color="#404040" />
            <Text className="text-neutral-500 text-base font-medium tracking-wide">
              Your cart is empty
            </Text>
            <Pressable
              onPress={() => router.back()}
              className="mt-2 flex-row items-center gap-2 border border-gray-500 px-5 py-2.5 rounded-full active:opacity-70"
            >
              <RemixIcon name="store-2-line" size={16} color="#f59e0b" />
              <Text className="text-gray-500 text-sm font-bold tracking-wide">
                Browse Products
              </Text>
            </Pressable>
          </View>
        ) : (
          items.map((it) => (
            <View
              key={it.id}
              className="flex-row items-center bg-neutral-900 border border-neutral-800 rounded-2xl p-3 gap-3"
            >
              {it.image ? (
                <Image
                  source={{ uri: it.image }}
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
                  {it.name}
                </Text>
                <Text className="text-amber-500 font-black text-base">
                  ₱{(it.price * it.quantity).toFixed(2)}
                </Text>
                <Text className="text-neutral-500 text-xs">
                  ₱{it.price.toFixed(2)} each
                </Text>

                <View className="flex-row items-center gap-3 mt-1">
                  <Pressable
                    onPress={() => dec(it.id)}
                    className="w-7 h-7 rounded-full bg-neutral-800 active:bg-neutral-700 items-center justify-center"
                  >
                    <RemixIcon name="subtract-line" size={14} color="#d4d4d4" />
                  </Pressable>
                  <Text className="text-white font-bold text-sm w-5 text-center">
                    {it.quantity}
                  </Text>
                  <Pressable
                    onPress={() => inc(it.id)}
                    className="w-7 h-7 rounded-full bg-gray-500 active:bg-gray-400 items-center justify-center"
                  >
                    <RemixIcon name="add-line" size={14} color="#1a1a1a" />
                  </Pressable>
                </View>
              </View>

              <Pressable
                onPress={() => remove(it.id)}
                className="w-8 h-8 rounded-full bg-neutral-800 active:bg-red-950 items-center justify-center self-start"
              >
                <RemixIcon name="close-line" size={16} color="#ef4444" />
              </Pressable>
            </View>
          ))
        )}
      </ScrollView>

      {items.length > 0 && (
        <View className="absolute bottom-0 left-0 right-0 bg-neutral-950 border-t border-neutral-800 px-5 pt-4 pb-8">
          <View className="flex-row justify-between items-center mb-4">
            <View>
              <Text className="text-neutral-400 text-xs tracking-widest uppercase font-medium">
                Total Amount
              </Text>
              <Text className="text-white text-2xl font-black tracking-tight">
                ₱{total.toFixed(2)}
              </Text>
            </View>
            <Text className="text-neutral-500 text-xs">
              {items.length} {items.length === 1 ? "item" : "items"}
            </Text>
          </View>

          <Pressable className="flex-row items-center justify-center gap-2.5 bg-gray-500-500 active:bg-gray-400 py-4 rounded-2xl">
            <RemixIcon name="secure-payment-line" size={20} color="#1a1a1a" />
            <Text className="text-neutral-950 font-black text-base tracking-wide">
              Checkout
            </Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}


