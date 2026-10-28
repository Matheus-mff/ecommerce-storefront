"use client";

import { useQuery } from "@tanstack/react-query";
import { getProducts } from "@/features/products/services/products-service";

export function useProducts() {
  return useQuery({
    queryKey: ["products"],
    queryFn: getProducts,
  });
}
