import AsyncStorage from "@react-native-async-storage/async-storage";

const CART_KEY = "@my_simple_cart";

export type CartItem = {
  id: string;
  name: string;
  price: number;
  image?: string;
  quantity: number;
};

export async function getCart(): Promise<CartItem[]> {
  try {
    const raw = await AsyncStorage.getItem(CART_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as CartItem[];
  } catch (e) {
    console.warn("getCart error", e);
    return [];
  }
}

async function saveCart(items: CartItem[]) {
  try {
    await AsyncStorage.setItem(CART_KEY, JSON.stringify(items));
  } catch (e) {
    console.warn("saveCart error", e);
  }
}

export async function addToCart(product: any) {
  const cart = await getCart();
  const idx = cart.findIndex((c) => c.id === product.id);
  if (idx >= 0) {
    cart[idx].quantity += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1,
    });
  }
  await saveCart(cart);
}

export async function removeFromCart(id: string) {
  const cart = await getCart();
  const next = cart.filter((c) => c.id !== id);
  await saveCart(next);
}

export async function updateQuantity(id: string, quantity: number) {
  const cart = await getCart();
  const idx = cart.findIndex((c) => c.id === id);
  if (idx >= 0) {
    cart[idx].quantity = Math.max(0, quantity);
    if (cart[idx].quantity === 0) cart.splice(idx, 1);
    await saveCart(cart);
  }
}

export async function clearCart() {
  await saveCart([]);
}
