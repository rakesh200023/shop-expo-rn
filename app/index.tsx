import { StatusBar } from "expo-status-bar";
import { SafeAreaView, ScrollView, View } from "react-native";
import { BrandCard } from "../components/BrandCard";
import { Typography } from "../components/ui/Typography";
import { BRANDS } from "../data/brands";

export default function HomeScreen() {
    return (
        <SafeAreaView className="flex-1 bg-surface-light">
            <StatusBar style="dark" />

            {/* Header */}
            <View className="px-4 py-4 bg-white border-b-2 border-black flex-row justify-between items-center">
                <Typography variant="h1" className="text-black text-2xl">
                    NEON<Typography variant="h1" className="text-neon-pink text-2xl">MARKET</Typography>
                </Typography>
                <View className="w-3 h-3 bg-neon-lime rounded-full animate-pulse" />
            </View>

            {/* Feed */}
            <ScrollView
                contentContainerStyle={{ padding: 16, paddingBottom: 100 }}
                showsVerticalScrollIndicator={false}
            >
                <View className="mb-4">
                    <Typography variant="label" className="text-gray-500 mb-2">
                        LIVE FEED • {new Date().toLocaleTimeString()}
                    </Typography>
                </View>

                {BRANDS.map((brand, index) => (
                    <BrandCard key={brand.id} brand={brand} index={index} />
                ))}

                <View className="items-center mt-8 mb-8">
                    <Typography variant="caption">END OF FEED</Typography>
                    <View className="w-full h-[1px] bg-gray-300 mt-2" />
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
