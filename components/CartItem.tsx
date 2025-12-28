"use client";

import { CartProduct } from "@/types/CartProduct";
import { useStore } from "@/store/store";
import { Button } from "./ui/button";
import { Plus, Minus, Trash2 } from "lucide-react";
import Image from "next/image";

export function CartItem({ product }: { product: CartProduct }) {
  const { incQty, decQty, removeProduct } = useStore();

  return (
    <div className="flex gap-4 py-4 border-b border-border last:border-0">
      <div className="relative h-20 w-20 bg-muted rounded-md overflow-hidden shrink-0">
        <Image
          src={product.image}
          alt={product.title}
          fill
          className="object-cover"
        />
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-sm truncate">{product.title}</h3>
        <p className="text-xs text-muted-foreground">{product.category}</p>
        <p className="text-sm font-bold mt-1">${product.price.toFixed(2)}</p>
      </div>
      <div className="flex flex-col items-end justify-between">
        <Button
          variant="ghost"
          size="icon-sm"
          onClick={() => removeProduct(product.id)}
          className="text-destructive hover:text-destructive"
        >
          <Trash2 className="h-4 w-4" />
        </Button>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="icon-sm"
            onClick={() => decQty(product.id)}
          >
            <Minus className="h-3 w-3" />
          </Button>
          <span className="text-sm font-semibold min-w-6 text-center">
            {product.qty}
          </span>
          <Button
            variant="outline"
            size="icon-sm"
            onClick={() => incQty(product.id)}
          >
            <Plus className="h-3 w-3" />
          </Button>
        </div>
      </div>
    </div>
  );
}
