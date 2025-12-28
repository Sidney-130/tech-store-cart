"use client";

import { ProductList } from "@/components/ProductList";
import { Cart } from "@/components/Cart";
import { CategoryNav } from "@/components/CategoryNav";
import { ShoppingBag } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="sticky top-0 z-10 border-b border-border bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60"
      >
        <div className="container mx-auto px-4 md:px-8 py-4">
          <div className="flex items-center justify-between">
            <motion.div
              className="flex items-center gap-2"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <ShoppingBag className="h-6 w-6" />
              <h1 className="text-2xl font-bold">Tech Store</h1>
            </motion.div>
            <Cart />
          </div>
        </div>
      </motion.header>

      <CategoryNav />

      <main className="container mx-auto px-4 md:px-8 py-8">
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h2 className="text-3xl font-bold mb-2">Shop by Category</h2>
          <p className="text-muted-foreground">
            Explore our curated collection of premium products across all
            categories
          </p>
        </motion.div>
        <ProductList />
      </main>

      <footer className="border-t border-border mt-16">
        <div className="container mx-auto px-4 py-8">
          <p className="text-center text-sm text-muted-foreground">
            @copyright 2025 Tech Store. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
