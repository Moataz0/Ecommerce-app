import { dummyCart } from "@/assets/assets";
import { Product } from "@/constants/types";
import { createContext, useContext, useEffect, useState } from "react";

export type CartItem = {
  id: string;
  productId: string;
  product: Product;
  quantity: number;
  size: string;
  price: number;
};

type CartContextType = {
  cartItems: CartItem[];
  loading: boolean;
  addToCart: (product: Product, size: string) => Promise<void>;
  removeFromCart: (ItemId: string, size: string) => Promise<void>;
  updateQuantity: (
    ItemId: string,
    quantity: number,
    size: string,
  ) => Promise<void>;
  clearCart: () => Promise<void>;
  cartTotal: number;
  itemCount: number;
  isLoading: boolean;
};
const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [loading, setLoading] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [cartTotal, setCartTotal] = useState(0);

  const fetchCart = async () => {
    setLoading(true);
    const serverCart = dummyCart;
    const mappedItems: CartItem[] = serverCart.items.map((item: any) => ({
      id: item.product._id,
      productId: item.product._id,
      product: item.product,
      quantity: item.quantity,
      size: item.size || "M",
      price: item.price,
    }));

    setCartItems(mappedItems);
    setCartTotal(serverCart.totalAmount);
    setLoading(false);
  };

  const addToCart = async (product: Product, size: string) => {
    setIsLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500));
    const existingItem = cartItems.find(
      (item) => item.productId === product._id && item.size === size,
    );
    if (existingItem) {
      setCartItems((prev) =>
        prev.map((item) =>
          item.id === existingItem.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        ),
      );
    } else {
      const newItem: CartItem = {
        id: `${product._id}-${size}`,
        productId: product._id,
        product: product,
        quantity: 1,
        size: size,
        price: product.price,
      };
      setCartItems((prev) => [...prev, newItem]);
    }
    setIsLoading(false);
  };

  const removeFromCart = async (productId: string, size: string) => {
    setIsLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500));
    setCartItems((prev) =>
      prev.filter((item) => item.productId !== productId || item.size !== size),
    );
    setIsLoading(false);
  };

  const updateQuantity = async (
    productId: string,
    quantity: number,
    size: string = "M",
  ) => {
    setIsLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500));
    setCartItems((prev) =>
      prev.map((item) =>
        item.productId === productId && item.size === size
          ? { ...item, quantity }
          : item,
      ),
    );
    setIsLoading(false);
  };

  const clearCart = async () => {
    setIsLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500));
    setCartItems([]);
    setIsLoading(false);
  };

  const itemCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  useEffect(() => {
    fetchCart();
  }, []);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        loading,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartTotal,
        itemCount,
        isLoading,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
