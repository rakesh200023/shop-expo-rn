import { useRouter } from "expo-router";
import { Gem } from "lucide-react-native";
import React from "react";
import { Image, Pressable, View } from "react-native";
import { BrandTheme, Product } from "../../data/brands";
import { Typography } from "../ui/Typography";

interface CardProps {
    product: Product;
    theme: BrandTheme;
    brandId: string;
}

export function GeometricCard({ product, theme, brandId }: CardProps) {
    const router = useRouter();

    return (
        <Pressable
            onPress={() => router.push(`/brand/${brandId}/product/${product.id}`)}
            className="w-[48%] mb-6 overflow-hidden"
            style={{
                backgroundColor: 'rgba(255,255,255,0.7)',
                borderTopLeftRadius: 20,
                borderBottomRightRadius: 20,
                borderWidth: 1,
                borderColor: theme.accent
            }}
        >
            <View className="h-48 w-full relative">
                <Image
                    source={{ uri: product.image }}
                    className="w-full h-full"
                    resizeMode="cover"
                />
                <View className="absolute top-0 right-0 bg-white/80 p-2 rounded-bl-xl">
                    <Gem size={16} color={theme.accent} />
                </View>
            </View>

            <View className="p-3 bg-white/50 backdrop-blur-sm">
                <Typography variant="h3" className="text-center text-sm mb-1" style={{ color: theme.text }}>
                    {product.name}
                </Typography>
                <View className="flex-row justify-center items-center">
                    <View className="h-[1px] w-4 bg-gray-400 mr-2" />
                    <Typography variant="body" className="text-center font-bold" style={{ color: theme.text }}>
                        ${product.price}
                    </Typography>
                    <View className="h-[1px] w-4 bg-gray-400 ml-2" />
                </View>
            </View>
        </Pressable>
    );
}
