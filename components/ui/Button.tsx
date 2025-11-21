import React from "react";
import { Pressable, PressableProps, View } from "react-native";
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withSequence,
    withSpring,
    withTiming
} from "react-native-reanimated";
import { cn, Typography } from "./Typography";

interface ButtonProps extends PressableProps {
    title: string;
    variant?: "primary" | "secondary" | "outline" | "ghost";
    size?: "sm" | "md" | "lg";
    className?: string;
    icon?: React.ReactNode;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function Button({
    title,
    variant = "primary",
    size = "md",
    className,
    icon,
    ...props
}: ButtonProps) {
    const scale = useSharedValue(1);
    const glitchX = useSharedValue(0);

    const handlePressIn = () => {
        scale.value = withSpring(0.95);
        // Glitch effect
        glitchX.value = withSequence(
            withTiming(5, { duration: 50 }),
            withTiming(-5, { duration: 50 }),
            withTiming(0, { duration: 50 })
        );
    };

    const handlePressOut = () => {
        scale.value = withSpring(1);
    };

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [
            { scale: scale.value },
            { translateX: glitchX.value }
        ],
    }));

    const baseStyles = "flex-row items-center justify-center border-2 border-transparent";

    const variants = {
        primary: "bg-black dark:bg-white border-black dark:border-white",
        secondary: "bg-surface-light dark:bg-surface-dark border-surface-light dark:border-surface-dark",
        outline: "bg-transparent border-black dark:border-white",
        ghost: "bg-transparent border-transparent",
    };

    const sizes = {
        sm: "px-3 py-1",
        md: "px-6 py-3",
        lg: "px-8 py-4",
    };

    const textColors = {
        primary: "text-white dark:text-black",
        secondary: "text-black dark:text-white",
        outline: "text-black dark:text-white",
        ghost: "text-black dark:text-white",
    };

    return (
        <AnimatedPressable
            onPressIn={handlePressIn}
            onPressOut={handlePressOut}
            className={cn(baseStyles, variants[variant], sizes[size], className)}
            {...props}
            style={[animatedStyle, props.style as any]}
        >
            {icon && <View className="mr-2">{icon}</View>}
            <Typography
                variant="label"
                className={cn("font-bold", textColors[variant])}
            >
                {title}
            </Typography>
        </AnimatedPressable>
    );
}
