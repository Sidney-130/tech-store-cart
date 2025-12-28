"use client";

import { Product } from "@/types/product";
import { Button } from "./ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { useStore } from "@/store/store";
import { ShoppingCart, Plus, Minus } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";

export function ProductCard({ product }: { product: Product }) {
  const { addProduct, getProductById, incQty, decQty } = useStore();
  const cartProduct = getProductById(product.id);
  const isInCart = !!cartProduct;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      whileHover={{ y: -8, transition: { duration: 0.2 } }}
    >
      <Card className="overflow-hidden shadow-md transition-shadow h-full p-0">
        <motion.div
          className="relative h-45 w-full bg-muted overflow-hidden"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
        >
          <Image
            src={product.image}
            alt={product.title}
            fill
            className="object-cover"
          />
        </motion.div>
        <CardHeader className="px-6 pt-6">
          <CardTitle className="line-clamp-2 text-lg">
            {product.title}
          </CardTitle>
          <p className="text-xs text-muted-foreground">{product.category}</p>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground line-clamp-2">
            {product.description}
          </p>
          <motion.p
            className="text-2xl font-bold mt-2"
            initial={{ scale: 1 }}
            whileHover={{ scale: 1.05 }}
          >
            ${product.price.toFixed(2)}
          </motion.p>
        </CardContent>
        <CardFooter>
          {isInCart ? (
            <motion.div
              className="flex items-center justify-between w-full gap-2"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              <Button
                variant="outline"
                size="icon"
                onClick={() => decQty(product.id)}
              >
                <Minus className="h-4 w-4" />
              </Button>
              <motion.span
                className="text-lg font-semibold min-w-8 text-center"
                key={cartProduct.qty}
                initial={{ scale: 1.5 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.2 }}
              >
                {cartProduct.qty}
              </motion.span>
              <Button
                variant="outline"
                size="icon"
                onClick={() => incQty(product.id)}
              >
                <Plus className="h-4 w-4" />
              </Button>
            </motion.div>
          ) : (
            <motion.div className="w-full" whileTap={{ scale: 0.95 }}>
              <Button className="w-full" onClick={() => addProduct(product)}>
                <ShoppingCart className="mr-2 h-4 w-4" />
                Add to Cart
              </Button>
            </motion.div>
          )}
        </CardFooter>
      </Card>
    </motion.div>
  );
}
