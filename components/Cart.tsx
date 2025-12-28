"use client";

import { useStore } from "@/store/store";
import { CartItem } from "./CartItem";
import { Button } from "./ui/button";
import { ShoppingCart, CheckCircle } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";

export function Cart() {
  const { products, setTotal, reset } = useStore();
  const [open, setOpen] = useState(false);

  const subtotal = useMemo(() => {
    return products.reduce((sum, product) => sum + product.price * product.qty, 0);
  }, [products]);

  const tax = useMemo(() => subtotal * 0.1, [subtotal]);
  const total = useMemo(() => subtotal + tax, [subtotal, tax]);

  useEffect(() => {
    setTotal(total);
  }, [total, setTotal]);

  const handleCheckout = () => {
    if (products.length === 0) return;

    const itemCount = products.reduce((sum, p) => sum + p.qty, 0);
    const itemsList = products
      .map((p) => `${p.qty}x ${p.title}`)
      .slice(0, 3)
      .join(", ");
    const moreItems = products.length > 3 ? ` and ${products.length - 3} more` : "";

    toast.success("Order placed successfully!", {
      description: `${itemCount} item${itemCount > 1 ? "s" : ""}: ${itemsList}${moreItems}. Total: $${total.toFixed(2)}`,
      icon: <CheckCircle className="h-5 w-5" />,
      duration: 5000,
    });

    reset();
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="icon" className="relative">
          <ShoppingCart className="h-5 w-5" />
          {products.length > 0 && (
            <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
              {products.length}
            </span>
          )}
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-md max-h-[80vh] flex flex-col">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <ShoppingCart className="h-5 w-5" />
            Shopping Cart ({products.length} items)
          </DialogTitle>
        </DialogHeader>

        {products.length === 0 ? (
          <div className="flex-1 flex items-center justify-center py-12">
            <div className="text-center">
              <ShoppingCart className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">Your cart is empty</p>
            </div>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto pr-2">
              {products.map((product) => (
                <CartItem key={product.id} product={product} />
              ))}
            </div>

            <div className="border-t border-border pt-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal:</span>
                <span className="font-semibold">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Tax (10%):</span>
                <span className="font-semibold">${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-lg font-bold pt-2 border-t border-border">
                <span>Total:</span>
                <span>${total.toFixed(2)}</span>
              </div>

              <div className="flex gap-2 pt-4">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={reset}
                >
                  Clear Cart
                </Button>
                <Button className="flex-1" onClick={handleCheckout}>
                  Checkout
                </Button>
              </div>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
