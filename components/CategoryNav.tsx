"use client";

import { useState } from "react";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const CATEGORIES = [
  { id: "all", label: "All Products" },
  { id: "laptops", label: "Laptops" },
  { id: "headsets", label: "Headsets" },
  { id: "glasses", label: "Glasses" },
  { id: "shoes", label: "Shoes" },
  { id: "bags", label: "Bags" },
  { id: "joggers", label: "Joggers" },
  { id: "jeans", label: "Jeans" },
  { id: "polos", label: "Polos" },
];

export function CategoryNav() {
  const [activeCategory, setActiveCategory] = useState("all");

  const scrollToCategory = (categoryId: string) => {
    setActiveCategory(categoryId);

    if (categoryId === "all") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const element = document.getElementById(categoryId);
    if (element) {
      const offset = 120; // Account for sticky header
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <motion.div
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="sticky top-[63px] z-20 bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60 border-b border-border"
    >
      <div className="container mx-auto px-4 md:px-8 py-4">
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide">
          {CATEGORIES.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.4 + index * 0.05 }}
            >
              <Button
                variant={activeCategory === category.id ? "default" : "outline"}
                size="sm"
                onClick={() => scrollToCategory(category.id)}
                className={cn(
                  "whitespace-nowrap transition-all",
                  activeCategory === category.id && "shadow-md"
                )}
              >
                {category.label}
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
