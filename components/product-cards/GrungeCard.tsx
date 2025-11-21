import { useRouter } from "expo-router";
import { Trees } from "lucide-react-native";
import React from "react";
import { Image, Pressable, View } from "react-native";
import { BrandTheme, Product } from "../../data/brands";
import { Typography } from "../ui/Typography";

interface CardProps {
    product: Product;
    theme: BrandTheme;
    brandId: string;
}

export function GrungeCard({ product, theme, brandId }: CardProps) {
    const router = useRouter();

    return (
        <Pressable
            onPress={() => router.push(`/brand/${brandId}/product/${product.id}`)}
            className="w-[48%] mb-4 bg-[#F0EAD6] overflow-hidden border border-gray-400"
            style={{ borderRadius: 4 }}
        >
            <View className="h-40 w-full relative p-2">
                <View className="absolute inset-0 bg-black/5" /> {/* Texture overlay simulation */}
                <Image
                    source={{ uri: product.image }}
                    className="w-full h-full rounded-sm"
                    resizeMode="cover"
                />
            </View>

            <View className="p-3">
                <View className="flex-row items-center mb-1">
                    <Trees size={14} color={theme.accent} />
                    <Typography variant="label" className="ml-1 text-[10px] text-gray-600">
                        NATURAL
                    </Typography>
                </View>
                <Typography variant="h3" className="text-black font-bold text-lg leading-5 mb-1" style={{ fontFamily: theme.fontHeader }}>
                    {product.name}
                </Typography>
                <Typography variant="body" className="text-gray-800 font-bold">
                    ${product.price}
                </Typography>
            </View>
        </Pressable>
    );
}
