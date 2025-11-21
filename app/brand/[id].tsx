import { useLocalSearchParams, useRouter } from "expo-router";
import { ArrowLeft, Menu } from "lucide-react-native";
import React from "react";
import { Dimensions, StatusBar as RNStatusBar, ScrollView, View } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, { interpolate, useAnimatedStyle, useSharedValue, withSpring } from "react-native-reanimated";
import { BrandSidebar } from "../../components/BrandSidebar";
import { ProductCardFactory } from "../../components/ProductCardFactory";
import { Button } from "../../components/ui/Button";
import { Typography } from "../../components/ui/Typography";
import { BRANDS } from "../../data/brands";

const { width } = Dimensions.get("window");
const SIDEBAR_WIDTH = width * 0.8;

export default function BrandSpace() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const router = useRouter();
    const brand = BRANDS.find((b) => b.id === id);
    const sidebarOpen = useSharedValue(0);

    const toggleSidebar = () => {
        sidebarOpen.value = withSpring(sidebarOpen.value === 0 ? 1 : 0);
    };

    const edgeSwipe = Gesture.Pan()
        .activeOffsetX([-20, 20]) // Easier to trigger
        .onUpdate((e) => {
            if (e.translationX > 0 && sidebarOpen.value === 0) {
                // Logic to follow finger could be added here, but for now we just trigger on end
            }
        })
        .onEnd((e) => {
            if (e.translationX > 50 && sidebarOpen.value === 0) {
                sidebarOpen.value = withSpring(1);
            }
        });

    const mainContentStyle = useAnimatedStyle(() => ({
        transform: [
            { translateX: interpolate(sidebarOpen.value, [0, 1], [0, SIDEBAR_WIDTH]) }
        ],
        borderRadius: interpolate(sidebarOpen.value, [0, 1], [0, 20]), // Optional: round corners when pushed
        overflow: 'hidden',
    }));

    if (!brand) {
        return (
            <View className="flex-1 items-center justify-center bg-white">
                <Typography>Brand not found</Typography>
            </View>
        );
    }

    return (
        <View style={{ flex: 1, backgroundColor: "#000" }}>
            <RNStatusBar
                barStyle={brand.theme.dark ? "light-content" : "dark-content"}
                backgroundColor={brand.theme.background}
            />

            {/* Main Content that gets pushed */}
            <Animated.View style={[{ flex: 1, backgroundColor: brand.theme.background }, mainContentStyle]}>
                {/* Custom Header */}
                <View className="flex-row justify-between items-center px-4 pt-12 pb-4 border-b border-gray-800/10">
                    <Button
                        title=""
                        icon={<ArrowLeft size={24} color={brand.theme.text} />}
                        variant="ghost"
                        onPress={() => router.back()}
                        className="p-0"
                    />
                    <Typography variant="h3" style={{ color: brand.theme.text }}>
                        {brand.name}
                    </Typography>
                    <Button
                        title=""
                        icon={<Menu size={24} color={brand.theme.text} />}
                        variant="ghost"
                        onPress={toggleSidebar}
                        className="p-0"
                    />
                </View>

                <GestureDetector gesture={edgeSwipe}>
                    <ScrollView
                        contentContainerStyle={{ padding: 16 }}
                        showsVerticalScrollIndicator={false}
                    >
                        {/* Hero Section */}
                        <View className="h-48 w-full mb-8 bg-gray-200 overflow-hidden">
                            {/* Could be a banner or featured product */}
                            <Typography variant="h1" className="absolute bottom-4 left-4 text-4xl" style={{ color: brand.theme.accent }}>
                                NEW ARRIVALS
                            </Typography>
                        </View>

                        {/* Product Grid */}
                        <View className="flex-row flex-wrap justify-between">
                            {brand.products.map((product) => (
                                <ProductCardFactory
                                    key={product.id}
                                    brand={brand}
                                    product={product}
                                />
                            ))}
                            {/* Duplicate products to fill grid for demo */}
                            {brand.products.map((product) => (
                                <ProductCardFactory
                                    key={`${product.id}-dup`}
                                    brand={brand}
                                    product={{ ...product, id: `${product.id}-dup` }}
                                />
                            ))}
                        </View>
                    </ScrollView>
                </GestureDetector>
            </Animated.View>

            <BrandSidebar
                brand={brand}
                isOpen={sidebarOpen}
                onClose={() => { sidebarOpen.value = withSpring(0); }}
            />
        </View>
    );
}
