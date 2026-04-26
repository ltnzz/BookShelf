import "dotenv/config";

export default {
    expo: {
        name: "moviedex",
        slug: "moviedex",
        version: "1.0.0",
        orientation: "portrait",
        icon: "./assets/icon.png",
        userInterfaceStyle: "light",
        newArchEnabled: true,

        splash: {
            image: "./assets/splash-icon.png",
            resizeMode: "contain",
            backgroundColor: "#ffffff",
        },

        ios: {
            supportsTablet: true,
        },

        android: {
            adaptiveIcon: {
                foregroundImage: "./assets/adaptive-icon.png",
                backgroundColor: "#ffffff",
            },
            edgeToEdgeEnabled: true,
        },

        web: {
            favicon: "./assets/favicon.png",
        },

        extra: {
            BASE_API_URL: process.env.BASE_API_URL,
        },

        plugins: ["expo-font"],
    },
};
