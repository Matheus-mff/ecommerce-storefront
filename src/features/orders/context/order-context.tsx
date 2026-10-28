"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { CartItem } from "@/types/cart";
import type { Order } from "@/types/order";

type OrderContextValue = {
  orders: Order[];
  isHydrated: boolean;
  createOrder: (items: CartItem[], total: number) => Order;
  clearOrders: () => void;
};

type OrderProviderProps = {
  children: React.ReactNode;
};

const ORDER_STORAGE_KEY = "ecommerce-storefront-orders";

const OrderContext = createContext<OrderContextValue | undefined>(undefined);

function getStoredOrders(): Order[] {
  const storedOrders = localStorage.getItem(ORDER_STORAGE_KEY);

  if (!storedOrders) {
    return [];
  }

  try {
    const parsedOrders = JSON.parse(storedOrders);

    return Array.isArray(parsedOrders) ? parsedOrders : [];
  } catch {
    return [];
  }
}

function saveOrders(orders: Order[]) {
  localStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(orders));
}

export function OrderProvider({ children }: OrderProviderProps) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setOrders(getStoredOrders());
      setIsHydrated(true);
    });

    return () => {
      cancelAnimationFrame(frame);
    };
  }, []);

  const createOrder = useCallback((items: CartItem[], total: number) => {
    const order: Order = {
      id: `EC-${Date.now()}`,
      createdAt: new Date().toISOString(),
      status: "confirmed",
      total,
      items: items.map((item) => ({
        productId: item.productId,
        slug: item.slug,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        image: item.image,
      })),
    };

    setOrders((currentOrders) => {
      const updatedOrders = [order, ...currentOrders];

      saveOrders(updatedOrders);

      return updatedOrders;
    });

    return order;
  }, []);

  const clearOrders = useCallback(() => {
    setOrders([]);
    saveOrders([]);
  }, []);

  const value = useMemo(
    () => ({
      orders,
      isHydrated,
      createOrder,
      clearOrders,
    }),
    [orders, isHydrated, createOrder, clearOrders],
  );

  return (
    <OrderContext.Provider value={value}>{children}</OrderContext.Provider>
  );
}

export function useOrders() {
  const context = useContext(OrderContext);

  if (!context) {
    throw new Error("useOrders must be used inside OrderProvider");
  }

  return context;
}
