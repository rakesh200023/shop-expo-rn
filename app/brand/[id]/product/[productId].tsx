import { useLocalSearchParams, useRouter } from "expo-router";
import { ShoppingBag, X } from "lucide-react-native";
import React, { useState } from "react";
import { Dimensions, Image, Pressable, ScrollView, View } from "react-native";
import Animated, { SlideInDown } from "react-native-reanimated";
import { Button } from "../../../../components/ui/Button";
import { Typography } from "../../../../components/ui/Typography";
import { BRANDS } from "../../../../data/brands";

const { width, height } = Dimensions.get("window");

export default function ProductModal() {
    const { id, productId } = useLocalSearchParams<{ id: string; productId: string }>();
    const router = useRouter();
    const brand = BRANDS.find((b) => b.id === id);
    const product = brand?.products.find((p) => p.id === productId);
    const [selectedSize, setSelectedSize] = useState("M");

    if (!brand || !product) {
        return null;
    }

    const sizes = ["XS", "S", "M", "L", "XL"];

    return (
        <View className="flex-1 justify-end">
            {/* Backdrop */}
            <Pressable
                className="absolute inset-0 bg-black/50"
                onPress={() => router.back()}
            />

            {/* Modal Content */}
            <Animated.View
                entering={SlideInDown.springify().damping(20)}
                className="bg-white h-[85%] w-full rounded-t-3xl overflow-hidden"
                style={{ backgroundColor: brand.theme.background }}
            >
                {/* Close Button */}
                <Pressable
                    onPress={() => router.back()}
                    className="absolute top-4 right-4 z-50 p-2 bg-black/10 rounded-full"
                >
                    <X size={24} color={brand.theme.text} />
                </Pressable>

                <ScrollView showsVerticalScrollIndicator={false}>
                    {/* Image Carousel (Simplified as single image for MVP) */}
                    <View className="w-full h-[400px] bg-gray-100">
                        <Image
                            source={{ uri: product.image }}
                            className="w-full h-full"
                            resizeMode="cover"
                        />
                    </View>

                    <View className="p-6">
                        {/* Header */}
                        <View className="flex-row justify-between items-start mb-2">
                            <View className="flex-1 mr-4">
                                <Typography variant="h2" style={{ color: brand.theme.text }}>
                                    {product.name}
                                </Typography>
                                <Typography variant="body" className="mt-1" style={{ color: brand.theme.text, opacity: 0.6 }}>
                                    {product.category}
                                </Typography>
                            </View>
                            <Typography variant="h2" style={{ color: brand.theme.accent }}>
                                ${product.price}
                            </Typography>
                        </View>

                        <View className="h-[1px] w-full bg-gray-200 my-6" />

                        {/* Size Selector */}
                        <Typography variant="label" className="mb-4" style={{ color: brand.theme.text }}>
                            SELECT SIZE
                        </Typography>
                        <View className="flex-row flex-wrap gap-3 mb-8">
                            {sizes.map((size) => (
                                <Pressable
                                    key={size}
                                    onPress={() => setSelectedSize(size)}
                                    className={`w-12 h-12 items-center justify-center border ${selectedSize === size
                                            ? "bg-black border-black dark:bg-white dark:border-white"
                                            : "bg-transparent border-gray-300"
                                        }`}
                                    style={selectedSize === size ? { backgroundColor: brand.theme.accent, borderColor: brand.theme.accent } : { borderColor: brand.theme.text }}
                                >
                                    <Typography
                                        variant="body"
                                        className={selectedSize === size ? "text-white font-bold" : "text-black"}
                                        style={{ color: selectedSize === size ? (brand.theme.dark ? "#000" : "#FFF") : brand.theme.text }}
                                    >
                                        {size}
                                    </Typography>
                                </Pressable>
                            ))}
                        </View>

                        {/* Add to Cart */}
                        <Button
                            title="ADD TO CART"
                            size="lg"
                            variant="primary"
                            className="w-full"
                            icon={<ShoppingBag size={20} color={brand.theme.dark ? "#000" : "#FFF"} />}
                            style={{
                                backgroundColor: brand.theme.text,
                                borderColor: brand.theme.text
                            }}
                        />

                        <View className="mt-4 items-center">
                            <Typography variant="caption" style={{ color: brand.theme.text, opacity: 0.5 }}>
                                FREE SHIPPING ON ORDERS OVER $100
                            </Typography>
                        </View>
                    </View>
                </ScrollView>
            </Animated.View>
        </View>
    );
}
