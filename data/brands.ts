
export interface Product {
    id: string;
    name: string;
    price: number;
    image: string;
    category: string;
}

export interface BrandTheme {
    background: string;
    text: string;
    accent: string;
    fontHeader: string;
    fontBody: string;
    dark: boolean;
}

export interface Brand {
    id: string;
    name: string;
    logo: string;
    coverImage: string;
    status: "trending" | "growing" | "bestseller" | "new";
    visitorCount: number;
    theme: BrandTheme;
    products: Product[];
    categories: string[];
    // New Deep Theming Properties
    vibe: string;
    cardStyle: 'sharp' | 'rounded' | 'grunge' | 'geometric';
    details: string[];
    animation: 'fast-linear' | 'slow-fade' | 'normal';
}

export const BRANDS: Brand[] = [
    {
        id: "gymshark",
        name: "Gymshark",
        logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Gymshark_logo.svg/1200px-Gymshark_logo.svg.png",
        coverImage: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop",
        status: "trending",
        visitorCount: 12450,
        theme: {
            background: "#000000",
            text: "#FFFFFF",
            accent: "#0088CC",
            fontHeader: "Inter-Bold",
            fontBody: "Inter-Regular",
            dark: true,
        },
        categories: ["Mens", "Womens", "Accessories"],
        products: [
            { id: "gs1", name: "Vital Seamless Leggings", price: 50, category: "Womens", image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop" },
            { id: "gs2", name: "Apex T-Shirt", price: 35, category: "Mens", image: "https://images.unsplash.com/photo-1581655353564-df123a1eb820?q=80&w=1000&auto=format&fit=crop" },
        ],
        vibe: "High-performance, aggressive",
        cardStyle: "sharp",
        details: ["Stock Level", "Fabric Tech"],
        animation: "fast-linear",
    },
    {
        id: "louis-vuitton",
        name: "Louis Vuitton",
        logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/Louis_Vuitton_logo_and_wordmark.svg/2560px-Louis_Vuitton_logo_and_wordmark.svg.png",
        coverImage: "https://images.unsplash.com/photo-1541597455068-49e3562bdfa4?q=80&w=2069&auto=format&fit=crop",
        status: "bestseller",
        visitorCount: 8902,
        theme: {
            background: "#F5F5DC",
            text: "#4A3728",
            accent: "#D4AF37",
            fontHeader: "SpaceMono-Regular",
            fontBody: "Inter-Regular",
            dark: false,
        },
        categories: ["Bags", "Clothing", "Shoes"],
        products: [
            { id: "lv1", name: "Speedy 30", price: 1490, category: "Bags", image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=1000&auto=format&fit=crop" },
        ],
        vibe: "Luxury, calm",
        cardStyle: "rounded",
        details: ["Collection Name"],
        animation: "slow-fade",
    },
    {
        id: "dr-squatch",
        name: "Dr. Squatch",
        logo: "https://upload.wikimedia.org/wikipedia/en/thumb/2/2e/Dr._Squatch_Soap_Co._logo.png/220px-Dr._Squatch_Soap_Co._logo.png",
        coverImage: "https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2000&auto=format&fit=crop",
        status: "growing",
        visitorCount: 4500,
        theme: {
            background: "#2E4A3D",
            text: "#FFFFFF",
            accent: "#FFA500",
            fontHeader: "Inter-Bold",
            fontBody: "Inter-Regular",
            dark: true,
        },
        categories: ["Soap", "Deo", "Hair"],
        products: [
            { id: "ds1", name: "Pine Tar Soap", price: 7, category: "Soap", image: "https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2000&auto=format&fit=crop" },
        ],
        vibe: "Rugged, natural",
        cardStyle: "grunge",
        details: ["Scent Notes"],
        animation: "normal",
    },
    {
        id: "swarovski",
        name: "Swarovski",
        logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/Swarovski_logo.svg/2560px-Swarovski_logo.svg.png",
        coverImage: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=2070&auto=format&fit=crop",
        status: "new",
        visitorCount: 3200,
        theme: {
            background: "#E0F7FA", // Icy Blue
            text: "#006064", // Dark Cyan
            accent: "#00BCD4", // Cyan
            fontHeader: "Inter-Bold",
            fontBody: "Inter-Regular",
            dark: false,
        },
        categories: ["Jewelry", "Watches", "Decor"],
        products: [
            { id: "sw1", name: "Millenia Necklace", price: 450, category: "Jewelry", image: "https://images.unsplash.com/photo-1599643478518-17488fbbcd75?q=80&w=1000&auto=format&fit=crop" },
        ],
        vibe: "Crystal, angular",
        cardStyle: "geometric",
        details: ["Cut", "Carat"],
        animation: "normal",
    },
];
