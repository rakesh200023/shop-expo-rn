import { useRouter } from "expo-router";
import { Flame, Sparkles, Star, TrendingUp } from "lucide-react-native";
import React from "react";
import { Image, Pressable, View } from "react-native";
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withDelay,
    withSpring,
    withTiming,
} from "react-native-reanimated";
import { COLORS } from "../constants/theme";
import { Brand } from "../data/brands";
import { Typography } from "./ui/Typography";

interface BrandCardProps {
    brand: Brand;
    index: number;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function BrandCard({ brand, index }: BrandCardProps) {
    const scale = useSharedValue(1);
    const opacity = useSharedValue(0);

    React.useEffect(() => {
        opacity.value = withDelay(index * 100, withTiming(1, { duration: 500 }));
    }, [index, opacity]);

    const handlePressIn = () => {
        scale.value = withSpring(0.98);
    };

    const handlePressOut = () => {
        scale.value = withSpring(1);
    };

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ scale: scale.value }],
        opacity: opacity.value,
    }));

    const getStatusIcon = () => {
        switch (brand.status) {
            case "trending": return <Flame size={16} color={COLORS.neonPink} />;
            case "growing": return <TrendingUp size={16} color={COLORS.neonCyan} />;
            case "bestseller": return <Star size={16} color={COLORS.neonLime} />;
            default: return <Sparkles size={16} color={COLORS.white} />;
        }
    };

    const router = useRouter();

    const handlePress = () => {
        router.push(`/brand/${brand.id}`);
    };

    return (
        <AnimatedPressable
            onPress={handlePress}
            onPressIn={handlePressIn}
            onPressOut={handlePressOut}
            style={[animatedStyle]}
            className="mb-6 bg-white overflow-hidden border-2 border-transparent active:border-neon-cyan"
        >
            {/* Cover Image */}
            <View className="h-64 w-full relative">
                <Image
                    source={{ uri: brand.coverImage }}
                    className="w-full h-full"
                    resizeMode="cover"
                />

                {/* Glassmorphism Overlay */}
                <View className="absolute inset-0 bg-white/10 backdrop-blur-md items-center justify-center">
                    {/* Brand Logo */}
                    <View className="w-24 h-24 bg-white p-2 shadow-lg">
                        <Image
                            source={{ uri: brand.logo }}
                            className="w-full h-full"
                            resizeMode="contain"
                        />
                    </View>
                </View>

                {/* Status Row (Metadata) */}
                <View className="absolute bottom-0 left-0 right-0 bg-white/90 p-4 flex-row justify-between items-center border-t-2 border-black">
                    <View>
                        <Typography variant="h3" className="text-black">{brand.name}</Typography>
                        <View className="flex-row items-center mt-1">
                            <View className="bg-black px-2 py-0.5 flex-row items-center mr-2">
                                {getStatusIcon()}
                                <Typography variant="label" className="text-white ml-1 text-[10px]">
                                    {brand.status.toUpperCase()}
                                </Typography>
                            </View>
                            <Typography variant="caption" className="text-black">
                                {brand.visitorCount.toLocaleString()} visiting
                            </Typography>
                        </View>
                    </View>

                    {/* Arrow or Action Indicator */}
                    <View className="w-8 h-8 bg-black items-center justify-center">
                        <Typography variant="h3" className="text-white text-xs">→</Typography>
                    </View>
                </View>
            </View>
        </AnimatedPressable>
    );
}
