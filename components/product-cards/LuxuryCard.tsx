import { useRouter } from "expo-router";
import React from "react";
import { Image, Pressable, View } from "react-native";
import { BrandTheme, Product } from "../../data/brands";
import { Typography } from "../ui/Typography";

interface CardProps {
    product: Product;
    theme: BrandTheme;
    brandId: string;
}

export function LuxuryCard({ product, theme, brandId }: CardProps) {
    const router = useRouter();

    return (
        <Pressable
            onPress={() => router.push(`/brand/${brandId}/product/${product.id}`)}
            className="w-[48%] mb-6 bg-white overflow-hidden"
            style={{
                borderRadius: 12,
                borderWidth: 1,
                borderColor: theme.accent
            }}
        >
            <View className="h-56 w-full relative bg-gray-50 p-4">
                <Image
                    source={{ uri: product.image }}
                    className="w-full h-full"
                    resizeMode="contain"
                />
            </View>

            <View className="p-4 items-center">
                <Typography variant="body" className="text-center text-xs tracking-widest mb-1" style={{ color: theme.text, fontFamily: theme.fontHeader }}>
                    {product.category.toUpperCase()}
                </Typography>
                <Typography variant="h3" className="text-center mb-2" style={{ color: theme.text, fontSize: 16 }}>
                    {product.name}
                </Typography>
                <Typography variant="body" className="text-center" style={{ color: theme.text }}>
                    ${product.price.toLocaleString()}
                </Typography>
            </View>
        </Pressable>
    );
}
