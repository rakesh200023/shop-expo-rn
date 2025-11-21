import { useRouter } from "expo-router";
import { Activity, Layers } from "lucide-react-native";
import React from "react";
import { Image, Pressable, View } from "react-native";
import { BrandTheme, Product } from "../../data/brands";
import { Typography } from "../ui/Typography";

interface CardProps {
    product: Product;
    theme: BrandTheme;
    brandId: string;
}

export function GymsharkCard({ product, theme, brandId }: CardProps) {
    const router = useRouter();

    return (
        <Pressable
            onPress={() => router.push(`/brand/${brandId}/product/${product.id}`)}
            className="w-[48%] mb-4 bg-white overflow-hidden border-2 border-transparent active:border-neon-cyan"
            style={{ borderRadius: 0 }} // Sharp edges
        >
            <View className="h-48 w-full relative">
                <Image
                    source={{ uri: product.image }}
                    className="w-full h-full"
                    resizeMode="cover"
                />
                {/* Stock Level Indicator */}
                <View className="absolute bottom-2 right-2 bg-black/80 px-2 py-1 flex-row items-center">
                    <Activity size={12} color={theme.accent} />
                    <Typography variant="label" className="text-white ml-1 text-[10px]">
                        HIGH STOCK
                    </Typography>
                </View>
            </View>

            <View className="p-3 bg-black">
                <Typography variant="h3" className="text-white italic" style={{ fontFamily: theme.fontHeader }}>
                    {product.name.toUpperCase()}
                </Typography>
                <View className="flex-row justify-between items-center mt-2">
                    <Typography variant="body" className="text-gray-400 text-xs">
                        {product.category}
                    </Typography>
                    <Typography variant="h3" className="text-white">
                        ${product.price}
                    </Typography>
                </View>

                <View className="mt-2 flex-row items-center">
                    <Layers size={12} color="gray" />
                    <Typography variant="caption" className="text-gray-400 ml-1 text-[10px]">
                        SEAMLESS TECH
                    </Typography>
                </View>
            </View>
        </Pressable>
    );
}
