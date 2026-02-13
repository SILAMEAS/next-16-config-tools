"use client";

import { Button } from "@/components/ui/button";
import { Product } from "@/lib/products";
import { useAppDispatch } from "@/lib/hooks";
import { addToCart } from "@/lib/features/cart/cartSlice";

export default function AddToCartButton({ product }: { product: Product }) {
  const dispatch = useAppDispatch();

  return (
    <Button
      size="lg"
      className="w-full md:w-auto"
      onClick={() => dispatch(addToCart(product))}
    >
      Add to Cart
    </Button>
  );
}
