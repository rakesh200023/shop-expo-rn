import { clsx, type ClassValue } from "clsx";
import { Text, TextProps } from "react-native";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface TypographyProps extends TextProps {
    variant?: "h1" | "h2" | "h3" | "body" | "caption" | "label";
    className?: string;
    color?: "primary" | "secondary" | "neon";
}

export function Typography({
    children,
    variant = "body",
    className,
    color = "primary",
    style,
    ...props
}: TypographyProps) {
    const baseStyles = "font-body text-black dark:text-white";

    const variants = {
        h1: "font-header text-4xl uppercase tracking-wider",
        h2: "font-header text-2xl uppercase tracking-wide",
        h3: "font-header text-xl uppercase",
        body: "font-body text-base",
        caption: "font-body text-sm text-gray-500",
        label: "font-header text-xs uppercase tracking-widest",
    };

    const colors = {
        primary: "text-black dark:text-white",
        secondary: "text-gray-600 dark:text-gray-400",
        neon: "text-neon-cyan shadow-neon", // Custom shadow class might be needed or just inline style
    };

    return (
        <Text
            className={cn(baseStyles, variants[variant], colors[color], className)}
            style={style}
            {...props}
        >
            {children}
        </Text>
    );
}
