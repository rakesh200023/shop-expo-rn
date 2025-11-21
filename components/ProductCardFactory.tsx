import React from "react";
import { Brand, Product } from "../data/brands";
import { GeometricCard } from "./product-cards/GeometricCard";
import { GrungeCard } from "./product-cards/GrungeCard";
import { GymsharkCard } from "./product-cards/GymsharkCard";
import { LuxuryCard } from "./product-cards/LuxuryCard";
import { ProductCard } from "./ProductCard"; // Fallback

interface ProductCardFactoryProps {
    brand: Brand;
    product: Product;
}

export function ProductCardFactory({ brand, product }: ProductCardFactoryProps) {
    switch (brand.cardStyle) {
        case "sharp":
            return <GymsharkCard product={product} theme={brand.theme} brandId={brand.id} />;
        case "rounded":
            return <LuxuryCard product={product} theme={brand.theme} brandId={brand.id} />;
        case "grunge":
            return <GrungeCard product={product} theme={brand.theme} brandId={brand.id} />;
        case "geometric":
            return <GeometricCard product={product} theme={brand.theme} brandId={brand.id} />;
        default:
            return <ProductCard product={product} theme={brand.theme} brandId={brand.id} />;
    }
}
