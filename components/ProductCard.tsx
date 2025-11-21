import { Link } from "expo-router";
import React from "react";
import { Image, Pressable, View } from "react-native";
import { BrandTheme, Product } from "../data/brands";
import { Typography } from "./ui/Typography";

interface ProductCardProps {
    product: Product;
    theme: BrandTheme;
    brandId: string;
}

export function ProductCard({ product, theme, brandId }: ProductCardProps) {
    return (
        <Link href={`/brand/${brandId}/product/${product.id}`} asChild>
            <Pressable className="w-[48%] mb-4">
                <View
                    className="aspect-[3/4] w-full mb-2 overflow-hidden border"
                    style={{ borderColor: theme.text, backgroundColor: theme.background }}
                >
                    <Image
                        source={{ uri: product.image }}
                        className="w-full h-full"
                        resizeMode="cover"
                    />
                    {/* Price Tag Overlay */}
                    <View
                        className="absolute bottom-0 right-0 px-2 py-1"
                        style={{ backgroundColor: theme.accent }}
                    >
                        <Typography variant="label" className="text-black font-bold">
                            ${product.price}
                        </Typography>
                    </View>
                </View>

                <Typography
                    variant="body"
                    className="font-bold"
                    style={{ color: theme.text }}
                    numberOfLines={1}
                >
                    {product.name}
                </Typography>
                <Typography
                    variant="caption"
                    style={{ color: theme.text, opacity: 0.7 }}
                >
                    {product.category}
                </Typography>
            </Pressable>
        </Link>
    );
}
