"use client";

import { Product } from "@/types/product";
import { ProductCard } from "./ProductCard";

const PRODUCTS_BY_CATEGORY: Record<string, Product[]> = {
  Laptops: [
    {
      id: "laptop-1",
      title: 'MacBook Pro 16"',
      price: 2499.99,
      image:
        "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&h=500&fit=crop",
      description:
        "Powerful M3 Max chip, 36GB RAM, 1TB SSD. Perfect for professionals.",
      category: "Laptops",
    },
    {
      id: "laptop-2",
      title: "Dell XPS 15",
      price: 1899.99,
      image:
        "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=500&h=500&fit=crop",
      description: "Intel i9 processor, 32GB RAM, stunning 4K OLED display.",
      category: "Laptops",
    },
    {
      id: "laptop-3",
      title: "Gaming Laptop ROG",
      price: 2199.99,
      image:
        "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500&h=500&fit=crop",
      description:
        "RTX 4080, 165Hz display, RGB keyboard. Ultimate gaming machine.",
      category: "Laptops",
    },
    {
      id: "laptop-4",
      title: "HP Spectre x360",
      price: 1699.99,
      image:
        "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500&h=500&fit=crop",
      description: "2-in-1 convertible, 4K touchscreen, premium build quality.",
      category: "Laptops",
    },
    {
      id: "laptop-5",
      title: "Lenovo ThinkPad X1",
      price: 1599.99,
      image:
        "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=500&h=500&fit=crop",
      description:
        "Business powerhouse, military-grade durability, legendary keyboard.",
      category: "Laptops",
    },
    {
      id: "laptop-6",
      title: "Microsoft Surface Laptop",
      price: 1299.99,
      image:
        "https://images.unsplash.com/photo-1484788984921-03950022c9ef?w=500&h=500&fit=crop",
      description:
        "Sleek design, PixelSense touchscreen, excellent battery life.",
      category: "Laptops",
    },
    {
      id: "laptop-7",
      title: "ASUS ZenBook Pro",
      price: 1799.99,
      image:
        "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=500&h=500&fit=crop",
      description: "ScreenPad Plus, powerful specs, creator-focused features.",
      category: "Laptops",
    },
    {
      id: "laptop-8",
      title: "Razer Blade 15",
      price: 2399.99,
      image:
        "https://images.unsplash.com/photo-1625948515291-69613efd103f?w=500&h=500&fit=crop",
      description: "Premium gaming laptop, slim design, powerful performance.",
      category: "Laptops",
    },
    {
      id: "laptop-9",
      title: "Acer Predator Helios",
      price: 1499.99,
      image:
        "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500&h=500&fit=crop",
      description:
        "Gaming on a budget, RTX graphics, high refresh rate display.",
      category: "Laptops",
    },
    {
      id: "laptop-10",
      title: "MacBook Air M3",
      price: 1199.99,
      image:
        "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=500&h=500&fit=crop",
      description:
        "Ultra-portable, all-day battery, fanless design, perfect for students.",
      category: "Laptops",
    },
  ],
  Headsets: [
    {
      id: "headset-1",
      title: "Sony WH-1000XM5",
      price: 399.99,
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop",
      description:
        "Industry-leading noise cancellation, 30-hour battery, premium sound.",
      category: "Headsets",
    },
    {
      id: "headset-2",
      title: "AirPods Max",
      price: 549.99,
      image:
        "https://images.unsplash.com/photo-1606841837239-c5a1a4a07af7?w=500&h=500&fit=crop",
      description:
        "Premium over-ear headphones with spatial audio and active noise cancellation.",
      category: "Headsets",
    },
    {
      id: "headset-3",
      title: "Gaming Headset Pro",
      price: 159.99,
      image:
        "https://images.unsplash.com/photo-1599669454699-248893623440?w=500&h=500&fit=crop",
      description: "7.1 surround sound, noise-canceling mic, RGB lighting.",
      category: "Headsets",
    },
    {
      id: "headset-4",
      title: "Bose QuietComfort 45",
      price: 329.99,
      image:
        "https://images.unsplash.com/photo-1545127398-14699f92334b?w=500&h=500&fit=crop",
      description:
        "Legendary comfort, excellent noise cancellation, balanced sound.",
      category: "Headsets",
    },
    {
      id: "headset-5",
      title: "Beats Studio3",
      price: 349.99,
      image:
        "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=500&h=500&fit=crop",
      description:
        "Apple W1 chip, Pure ANC, 22-hour battery, bass-forward sound.",
      category: "Headsets",
    },
    {
      id: "headset-6",
      title: "SteelSeries Arctis Pro",
      price: 249.99,
      image:
        "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcf?w=500&h=500&fit=crop",
      description: "Hi-Res audio certified, premium build, gaming excellence.",
      category: "Headsets",
    },
    {
      id: "headset-7",
      title: "Sennheiser HD 660S",
      price: 449.99,
      image:
        "https://images.unsplash.com/photo-1577174881658-0f30cfde3350?w=500&h=500&fit=crop",
      description: "Audiophile-grade, open-back design, exceptional clarity.",
      category: "Headsets",
    },
    {
      id: "headset-8",
      title: "HyperX Cloud Alpha",
      price: 99.99,
      image:
        "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=500&h=500&fit=crop",
      description: "Dual chamber drivers, durable aluminum frame, comfortable.",
      category: "Headsets",
    },
    {
      id: "headset-9",
      title: "Audio-Technica ATH-M50X",
      price: 169.99,
      image:
        "https://images.unsplash.com/photo-1528148343865-51218c4a13e6?w=500&h=500&fit=crop",
      description:
        "Studio monitoring, exceptional sound isolation, professional grade.",
      category: "Headsets",
    },
    {
      id: "headset-10",
      title: "Logitech G Pro X",
      price: 129.99,
      image:
        "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500&h=500&fit=crop",
      description: "Blue VO!CE technology, pro-grade mic, tournament ready.",
      category: "Headsets",
    },
  ],
  Glasses: [
    {
      id: "glasses-1",
      title: "Ray-Ban Aviator",
      price: 189.99,
      image:
        "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500&h=500&fit=crop",
      description:
        "Classic aviator sunglasses with polarized lenses and UV protection.",
      category: "Glasses",
    },
    {
      id: "glasses-2",
      title: "Oakley Sport",
      price: 249.99,
      image:
        "https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?w=500&h=500&fit=crop",
      description: "High-performance sports sunglasses with impact resistance.",
      category: "Glasses",
    },
    {
      id: "glasses-3",
      title: "Wayfarer Classic",
      price: 169.99,
      image:
        "https://images.unsplash.com/photo-1509695507497-903c140c43b0?w=500&h=500&fit=crop",
      description: "Timeless design with modern UV protection and comfort fit.",
      category: "Glasses",
    },
    {
      id: "glasses-4",
      title: "Polarized Sport Shades",
      price: 139.99,
      image:
        "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&h=500&fit=crop",
      description:
        "Lightweight, polarized lenses, perfect for outdoor activities.",
      category: "Glasses",
    },
    {
      id: "glasses-5",
      title: "Vintage Round Glasses",
      price: 119.99,
      image:
        "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=500&h=500&fit=crop",
      description:
        "Retro round frames, UV400 protection, stylish everyday wear.",
      category: "Glasses",
    },
    {
      id: "glasses-6",
      title: "Designer Cat Eye",
      price: 219.99,
      image:
        "https://images.unsplash.com/photo-1508296695146-257a814070b4?w=500&h=500&fit=crop",
      description:
        "Elegant cat-eye design, acetate frames, luxury fashion statement.",
      category: "Glasses",
    },
    {
      id: "glasses-7",
      title: "Driving Glasses",
      price: 159.99,
      image:
        "https://images.unsplash.com/photo-1577803645773-f96470509666?w=500&h=500&fit=crop",
      description: "Reduces glare, enhances contrast, perfect for long drives.",
      category: "Glasses",
    },
    {
      id: "glasses-8",
      title: "Blue Light Blockers",
      price: 89.99,
      image:
        "https://images.unsplash.com/photo-1591076482161-42ce6da69f67?w=500&h=500&fit=crop",
      description: "Computer glasses, reduces eye strain, modern frames.",
      category: "Glasses",
    },
    {
      id: "glasses-9",
      title: "Clubmaster Sunglasses",
      price: 179.99,
      image:
        "https://images.unsplash.com/photo-1556306535-0f09a537f0a3?w=500&h=500&fit=crop",
      description: "Half-frame design, retro-modern style, premium quality.",
      category: "Glasses",
    },
    {
      id: "glasses-10",
      title: "Sports Wrap Sunglasses",
      price: 199.99,
      image:
        "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=500&h=500&fit=crop",
      description: "Wrap-around protection, cycling and running optimized.",
      category: "Glasses",
    },
  ],
  Shoes: [
    {
      id: "shoes-1",
      title: "Nike Air Max 270",
      price: 159.99,
      image:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop",
      description:
        "Iconic Air Max cushioning, breathable mesh, all-day comfort.",
      category: "Shoes",
    },
    {
      id: "shoes-2",
      title: "Adidas Ultraboost",
      price: 179.99,
      image:
        "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=500&h=500&fit=crop",
      description:
        "Energy-returning Boost cushioning, Primeknit upper, responsive ride.",
      category: "Shoes",
    },
    {
      id: "shoes-3",
      title: "Converse Chuck Taylor",
      price: 69.99,
      image:
        "https://images.unsplash.com/photo-1607522370275-f14206abe5d3?w=500&h=500&fit=crop",
      description:
        "Classic canvas sneakers, timeless style, versatile everyday wear.",
      category: "Shoes",
    },
    {
      id: "shoes-4",
      title: "Puma RS-X",
      price: 119.99,
      image:
        "https://images.unsplash.com/photo-1584735175315-9d5df23860e6?w=500&h=500&fit=crop",
      description: "Retro-futuristic design, chunky silhouette, bold colors.",
      category: "Shoes",
    },
    {
      id: "shoes-5",
      title: "New Balance 574",
      price: 89.99,
      image:
        "https://images.unsplash.com/photo-1539185441755-769473a23570?w=500&h=500&fit=crop",
      description: "Heritage style, ENCAP midsole, premium suede and mesh.",
      category: "Shoes",
    },
    {
      id: "shoes-6",
      title: "Vans Old Skool",
      price: 74.99,
      image:
        "https://images.unsplash.com/photo-1543508282-6319a3e2621f?w=500&h=500&fit=crop",
      description:
        "Skateboarding classic, iconic side stripe, durable construction.",
      category: "Shoes",
    },
    {
      id: "shoes-7",
      title: "Jordan 1 Retro High",
      price: 169.99,
      image:
        "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=500&h=500&fit=crop",
      description: "Basketball legend, premium leather, iconic colorways.",
      category: "Shoes",
    },
    {
      id: "shoes-8",
      title: "Reebok Classic Leather",
      price: 79.99,
      image:
        "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=500&h=500&fit=crop",
      description: "Timeless design, soft leather upper, comfortable insole.",
      category: "Shoes",
    },
    {
      id: "shoes-9",
      title: "ASICS Gel-Kayano",
      price: 159.99,
      image:
        "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&h=500&fit=crop",
      description: "Premium running shoe, GEL cushioning, stability support.",
      category: "Shoes",
    },
    {
      id: "shoes-10",
      title: "Yeezy Boost 350",
      price: 229.99,
      image:
        "https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=500&h=500&fit=crop",
      description: "Designer sneaker, Primeknit upper, Boost technology.",
      category: "Shoes",
    },
  ],
  Bags: [
    {
      id: "bag-1",
      title: "Leather Backpack",
      price: 199.99,
      image:
        "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=500&fit=crop",
      description:
        "Premium leather, laptop compartment, multiple pockets, professional look.",
      category: "Bags",
    },
    {
      id: "bag-2",
      title: "Travel Duffel Bag",
      price: 129.99,
      image:
        "https://images.unsplash.com/photo-1491637639811-60e2756cc1c7?w=500&h=500&fit=crop",
      description:
        "Spacious weekend bag, water-resistant, adjustable strap, multiple compartments.",
      category: "Bags",
    },
    {
      id: "bag-3",
      title: "Designer Tote Bag",
      price: 249.99,
      image:
        "https://images.unsplash.com/photo-1564422170194-896b89110ef8?w=500&h=500&fit=crop",
      description:
        "Luxury leather tote, spacious interior, elegant design, perfect for work.",
      category: "Bags",
    },
    {
      id: "bag-4",
      title: "Canvas Messenger Bag",
      price: 89.99,
      image:
        "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&h=500&fit=crop",
      description:
        "Vintage style, durable canvas, crossbody strap, urban commute.",
      category: "Bags",
    },
    {
      id: "bag-5",
      title: "Gym Duffle",
      price: 59.99,
      image:
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=500&fit=crop",
      description: "Workout essential, shoe compartment, water bottle pocket.",
      category: "Bags",
    },
    {
      id: "bag-6",
      title: "Crossbody Sling Bag",
      price: 79.99,
      image:
        "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=500&h=500&fit=crop",
      description: "Compact design, anti-theft features, perfect for travel.",
      category: "Bags",
    },
    {
      id: "bag-7",
      title: "Rolling Carry-On",
      price: 179.99,
      image:
        "https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?w=500&h=500&fit=crop",
      description: "Hardshell luggage, TSA-approved lock, spinner wheels.",
      category: "Bags",
    },
    {
      id: "bag-8",
      title: "Laptop Briefcase",
      price: 149.99,
      image:
        "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=500&h=500&fit=crop",
      description:
        "Professional leather briefcase, padded laptop sleeve, document organizer.",
      category: "Bags",
    },
    {
      id: "bag-9",
      title: "Camera Backpack",
      price: 139.99,
      image:
        "https://images.unsplash.com/photo-1491637639811-60e2756cc1c7?w=500&h=500&fit=crop",
      description:
        "Photographer's choice, customizable dividers, weather-resistant.",
      category: "Bags",
    },
    {
      id: "bag-10",
      title: "Mini Crossbody",
      price: 69.99,
      image:
        "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=500&h=500&fit=crop",
      description: "Compact and chic, perfect for essentials, evening out.",
      category: "Bags",
    },
  ],
  Joggers: [
    {
      id: "joggers-1",
      title: "Nike Tech Fleece",
      price: 99.99,
      image:
        "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500&h=500&fit=crop",
      description:
        "Premium fleece joggers, tapered fit, zippered pockets, ultimate comfort.",
      category: "Joggers",
    },
    {
      id: "joggers-2",
      title: "Adidas Tiro Track Pants",
      price: 64.99,
      image:
        "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=500&h=500&fit=crop",
      description:
        "Slim fit, moisture-wicking fabric, ankle zips, iconic 3-stripes.",
      category: "Joggers",
    },
    {
      id: "joggers-3",
      title: "Athletic Joggers",
      price: 49.99,
      image:
        "https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=500&h=500&fit=crop",
      description:
        "Breathable fabric, elastic waistband, relaxed fit, everyday wear.",
      category: "Joggers",
    },
    {
      id: "joggers-4",
      title: "Puma Evostripe Pants",
      price: 54.99,
      image:
        "https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=500&h=500&fit=crop",
      description:
        "Cotton blend, side pockets, signature stripes, casual comfort.",
      category: "Joggers",
    },
    {
      id: "joggers-5",
      title: "Under Armour Rival",
      price: 59.99,
      image:
        "https://images.unsplash.com/photo-1598522325074-042db73aa4e6?w=500&h=500&fit=crop",
      description: "Lightweight fleece, brushed interior, performance fit.",
      category: "Joggers",
    },
    {
      id: "joggers-6",
      title: "Champion Powerblend",
      price: 39.99,
      image:
        "https://images.unsplash.com/photo-1552902875-9ac1f9fe0c3a?w=500&h=500&fit=crop",
      description: "Classic sweatpants, soft cotton blend, logo embroidery.",
      category: "Joggers",
    },
    {
      id: "joggers-7",
      title: "Lululemon ABC Jogger",
      price: 128.0,
      image:
        "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=500&h=500&fit=crop",
      description:
        "Anti-ball crushing, technical fabric, water-repellent, versatile.",
      category: "Joggers",
    },
    {
      id: "joggers-8",
      title: "Reebok Training Essentials",
      price: 44.99,
      image:
        "https://images.unsplash.com/photo-1552902875-9ac1f9fe0c3a?w=500&h=500&fit=crop",
      description: "Workout ready, speedwick technology, ergonomic fit.",
      category: "Joggers",
    },
    {
      id: "joggers-9",
      title: "New Balance Essentials",
      price: 49.99,
      image:
        "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=500&h=500&fit=crop",
      description: "Stacked logo, French terry, comfortable waistband.",
      category: "Joggers",
    },
    {
      id: "joggers-10",
      title: "Jordan Flight Fleece",
      price: 74.99,
      image:
        "https://images.unsplash.com/photo-1552346989-e069318e20a5?w=500&h=500&fit=crop",
      description: "Brushed-back fleece, Jumpman logo, athletic style.",
      category: "Joggers",
    },
  ],
  Jeans: [
    {
      id: "jeans-1",
      title: "Levi's 501 Original",
      price: 89.99,
      image:
        "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&h=500&fit=crop",
      description:
        "Classic straight fit, button fly, iconic denim, timeless style.",
      category: "Jeans",
    },
    {
      id: "jeans-2",
      title: "Slim Fit Black Jeans",
      price: 79.99,
      image:
        "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500&h=500&fit=crop",
      description:
        "Modern slim fit, stretch denim, versatile black wash, comfortable all day.",
      category: "Jeans",
    },
    {
      id: "jeans-3",
      title: "Ripped Skinny Jeans",
      price: 94.99,
      image:
        "https://images.unsplash.com/photo-1604176354204-9268737828e4?w=500&h=500&fit=crop",
      description:
        "Trendy distressed look, skinny fit, premium denim, fashion-forward.",
      category: "Jeans",
    },
    {
      id: "jeans-4",
      title: "Wrangler Bootcut",
      price: 69.99,
      image:
        "https://images.unsplash.com/photo-1602293589930-45aad59ba3ab?w=500&h=500&fit=crop",
      description: "Western heritage, relaxed through thigh, classic bootcut.",
      category: "Jeans",
    },
    {
      id: "jeans-5",
      title: "Diesel Thommer Slim",
      price: 179.99,
      image:
        "https://images.unsplash.com/photo-1542574621-e088a4464f7e?w=500&h=500&fit=crop",
      description: "Premium Italian denim, slim-skinny fit, modern wash.",
      category: "Jeans",
    },
    {
      id: "jeans-6",
      title: "G-Star Raw 3301",
      price: 119.99,
      image:
        "https://images.unsplash.com/photo-1598554747436-c9293d6a588f?w=500&h=500&fit=crop",
      description: "Straight tapered, raw denim, industrial design.",
      category: "Jeans",
    },
    {
      id: "jeans-7",
      title: "American Eagle Flex",
      price: 54.99,
      image:
        "https://images.unsplash.com/photo-1605518216938-7c31b7b14ad0?w=500&h=500&fit=crop",
      description:
        "Extreme flex, everyday comfort, modern fit, affordable style.",
      category: "Jeans",
    },
    {
      id: "jeans-8",
      title: "Calvin Klein Slim",
      price: 89.99,
      image:
        "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=500&h=500&fit=crop",
      description: "Designer denim, slim fit, premium quality, signature logo.",
      category: "Jeans",
    },
    {
      id: "jeans-9",
      title: "True Religion Rocco",
      price: 199.99,
      image:
        "https://images.unsplash.com/photo-1582552938357-32b906253c44?w=500&h=500&fit=crop",
      description:
        "Skinny with flap pockets, horseshoe stitching, luxury denim.",
      category: "Jeans",
    },
    {
      id: "jeans-10",
      title: "Nudie Jeans Lean Dean",
      price: 159.99,
      image:
        "https://images.unsplash.com/photo-1555689502-c4b22d76c56f?w=500&h=500&fit=crop",
      description:
        "Organic cotton, slim fit, sustainable fashion, Swedish design.",
      category: "Jeans",
    },
  ],
  Polos: [
    {
      id: "polo-1",
      title: "Ralph Lauren Polo",
      price: 89.99,
      image:
        "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=500&h=500&fit=crop",
      description:
        "Classic fit polo, premium cotton piqué, iconic logo, timeless elegance.",
      category: "Polos",
    },
    {
      id: "polo-2",
      title: "Performance Polo Shirt",
      price: 59.99,
      image:
        "https://images.unsplash.com/photo-1626497764746-6dc36546b388?w=500&h=500&fit=crop",
      description:
        "Moisture-wicking fabric, athletic fit, breathable, perfect for sports.",
      category: "Polos",
    },
    {
      id: "polo-3",
      title: "Slim Fit Polo",
      price: 49.99,
      image:
        "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500&h=500&fit=crop",
      description:
        "Modern slim fit, soft cotton blend, versatile colors, casual sophistication.",
      category: "Polos",
    },
    {
      id: "polo-4",
      title: "Lacoste Classic Polo",
      price: 98.0,
      image:
        "https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?w=500&h=500&fit=crop",
      description:
        "Iconic crocodile logo, piqué cotton, French elegance, sport heritage.",
      category: "Polos",
    },
    {
      id: "polo-5",
      title: "Tommy Hilfiger Polo",
      price: 69.99,
      image:
        "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=500&h=500&fit=crop",
      description:
        "Preppy style, flag logo, comfortable fit, American classic.",
      category: "Polos",
    },
    {
      id: "polo-6",
      title: "Fred Perry M12",
      price: 84.99,
      image:
        "https://images.unsplash.com/photo-1598032895397-b9a2e93c6258?w=500&h=500&fit=crop",
      description:
        "British heritage, twin tipped, laurel wreath, mod culture icon.",
      category: "Polos",
    },
    {
      id: "polo-7",
      title: "Nike Dri-FIT Polo",
      price: 64.99,
      image:
        "https://images.unsplash.com/photo-1621072156002-e2fccdc0b176?w=500&h=500&fit=crop",
      description: "Moisture-wicking, golf-ready, athletic cut, swoosh logo.",
      category: "Polos",
    },
    {
      id: "polo-8",
      title: "Hugo Boss Polo",
      price: 119.0,
      image:
        "https://images.unsplash.com/photo-1602810316498-ab67cf68c8e1?w=500&h=500&fit=crop",
      description:
        "Luxury cotton, tailored fit, refined details, German craftsmanship.",
      category: "Polos",
    },
    {
      id: "polo-9",
      title: "Burberry Check Polo",
      price: 349.99,
      image:
        "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=500&h=500&fit=crop",
      description:
        "Signature check trim, luxury polo, British heritage, premium quality.",
      category: "Polos",
    },
    {
      id: "polo-10",
      title: "Uniqlo Dry Pique",
      price: 29.9,
      image:
        "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=500&h=500&fit=crop",
      description:
        "Budget-friendly, quick-dry fabric, minimalist design, everyday essential.",
      category: "Polos",
    },
  ],
};

export function ProductList() {
  return (
    <div className="space-y-12">
      {Object.entries(PRODUCTS_BY_CATEGORY).map(([category, products]) => (
        <section key={category} id={category.toLowerCase()}>
          <div className="mb-6">
            <h3 className="text-2xl font-bold mb-2">{category}</h3>
            <div className="h-1 w-20 bg-primary rounded"></div>
          </div>
          <div className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory">
            {products.map((product) => (
              <div
                key={product.id}
                className="flex-none w-[250px] md:w-[300px] snap-start"
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
