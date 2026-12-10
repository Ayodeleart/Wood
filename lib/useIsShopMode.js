"use client";

import { usePathname } from "next/navigation";

// Store routes use the shop chrome. "/" is always the landing page.
const SHOP_ROUTES = ["/shop", "/products", "/collections", "/cart", "/account"];

export function useIsShopMode() {
  const pathname = usePathname();
  return SHOP_ROUTES.some((route) => pathname?.startsWith(route));
}
