import { Users, Wifi, X } from "lucide-react-native";
import React from "react";
import { Dimensions, Pressable, View } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, {
    Extrapolation,
    interpolate,
    runOnJS,
    SharedValue,
    useAnimatedStyle,
    withSpring
} from "react-native-reanimated";
import { COLORS } from "../constants/theme";
import { Brand } from "../data/brands";
import { Typography } from "./ui/Typography";

const { width, height } = Dimensions.get("window");
const SIDEBAR_WIDTH = width * 0.8;

interface BrandSidebarProps {
    brand: Brand;
    isOpen: SharedValue<number>; // 0 = closed, 1 = open
    onClose: () => void;
}

export function BrandSidebar({ brand, isOpen, onClose }: BrandSidebarProps) {
    const pan = React.useMemo(() => Gesture.Pan()
        .onUpdate((event) => {
            if (event.translationX < 0) {
                // Dragging left to close
                isOpen.value = interpolate(
                    event.translationX,
                    [-SIDEBAR_WIDTH, 0],
                    [0, 1],
                    Extrapolation.CLAMP
                );
            }
        })
        .onEnd((event) => {
            if (event.translationX < -SIDEBAR_WIDTH / 3 || event.velocityX < -500) {
                isOpen.value = withSpring(0, { damping: 20, stiffness: 90 });
                runOnJS(onClose)();
            } else {
                isOpen.value = withSpring(1, { damping: 20, stiffness: 90 });
            }
        }), [onClose]);

    const sidebarStyle = useAnimatedStyle(() => ({
        transform: [
            { translateX: interpolate(isOpen.value, [0, 1], [-SIDEBAR_WIDTH, 0]) }
        ],
    }));

    const backdropStyle = useAnimatedStyle(() => ({
        opacity: isOpen.value,
        pointerEvents: isOpen.value > 0 ? "auto" : "none",
    }));

    return (
        <>
            {/* Backdrop */}
            <Animated.View
                style={[
                    { position: "absolute", inset: 0, backgroundColor: "rgba(0,0,0,0.5)", zIndex: 40 },
                    backdropStyle
                ]}
            >
                <Pressable style={{ flex: 1 }} onPress={onClose} />
            </Animated.View>

            {/* Sidebar */}
            <GestureDetector gesture={pan}>
                <Animated.View
                    style={[
                        {
                            position: "absolute",
                            left: 0,
                            top: 0,
                            bottom: 0,
                            width: SIDEBAR_WIDTH,
                            zIndex: 50,
                            backgroundColor: brand.theme.background,
                            borderRightWidth: 2,
                            borderColor: brand.theme.accent,
                        },
                        sidebarStyle
                    ]}
                >
                    <View className="flex-1 p-6 pt-12">
                        {/* Header */}
                        <View className="flex-row justify-between items-center mb-8">
                            <Typography
                                variant="h2"
                                style={{ color: brand.theme.text }}
                            >
                                MENU
                            </Typography>
                            <Pressable onPress={onClose}>
                                <X size={24} color={brand.theme.text} />
                            </Pressable>
                        </View>

                        {/* Brand Info */}
                        <View className="mb-8 border-b border-gray-700 pb-4">
                            <Typography variant="h1" style={{ color: brand.theme.accent, fontSize: 32 }}>
                                {brand.name.toUpperCase()}
                            </Typography>
                            <View className="flex-row items-center mt-4 space-x-4">
                                <View className="flex-row items-center mr-4">
                                    <Users size={16} color={brand.theme.text} />
                                    <Typography className="ml-2" style={{ color: brand.theme.text }}>
                                        {brand.visitorCount.toLocaleString()}
                                    </Typography>
                                </View>
                                <View className="flex-row items-center">
                                    <Wifi size={16} color={COLORS.neonLime} />
                                    <Typography className="ml-2 text-neon-lime">
                                        ONLINE
                                    </Typography>
                                </View>
                            </View>
                        </View>

                        {/* Categories */}
                        <View className="flex-1">
                            <Typography variant="label" className="mb-4" style={{ color: brand.theme.text, opacity: 0.7 }}>
                                CATEGORIES
                            </Typography>
                            {brand.categories.map((cat, index) => (
                                <Pressable key={index} className="py-3 border-b border-gray-800">
                                    <Typography variant="h3" style={{ color: brand.theme.text }}>
                                        {cat}
                                    </Typography>
                                </Pressable>
                            ))}
                        </View>

                        {/* Footer */}
                        <View className="mt-auto">
                            <Typography variant="caption" style={{ color: brand.theme.text, opacity: 0.5 }}>
                                POWERED BY NEON MARKET
                            </Typography>
                        </View>
                    </View>
                </Animated.View>
            </GestureDetector>
        </>
    );
}
