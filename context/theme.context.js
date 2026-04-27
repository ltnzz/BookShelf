import { createContext, useState, useEffect, useMemo } from "react";
import { useColorScheme } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const ThemeContext = createContext();
const darkColors = {
    background: "#121212",
    text: "#F5F5F5",
    card: "#1E1E1E",
    border: "#333333", // Tambahin ini buat border tipis tadi
    primary: "#FF8EBE", // Pink buat aksen di Dark Mode
    tabActive: "#FF8EBE",
    tabInactive: "#ffffff80",
    tabBlur: "dark",
};

const lightColors = {
    background: "#FFF0F5", // Pink super soft (Lavender Blush) buat BG utama biar gak "ngejreng"
    text: "#4A2C3A", // Teks cokelat gelap/plum biar masuk sama pinknya
    card: "#FFFFFF", // Card tetep putih biar poster film stand out
    border: "#FFD1E3", // Border pink soft
    primary: "#FF4D94", // Pink cerah buat tombol/aksen
    tabActive: "#FF4D94",
    tabInactive: "#BDBDBD",
    tabBlur: "light",
};

export const ThemeProvider = ({ children }) => {
    const system = useColorScheme();
    const [isDarkMode, setIsDarkMode] = useState(false);
    useEffect(() => {
        const loadTheme = async () => {
            try {
                const saved = await AsyncStorage.getItem("theme");

                if (saved !== null) {
                    setIsDarkMode(saved === "dark");
                } else {
                    setIsDarkMode(system === "dark");
                }
            } catch (e) {
                setIsDarkMode(false);
            }
        };

        loadTheme();
    }, [system]);
    const toggleTheme = async () => {
        setIsDarkMode((prev) => {
            const next = !prev;
            AsyncStorage.setItem("theme", next ? "dark" : "light");
            return next;
        });
    };
    const colors = isDarkMode ? darkColors : lightColors;

    const value = useMemo(
        () => ({
            isDarkMode,
            toggleTheme,
            colors,
        }),
        [isDarkMode]
    );

    return (
        <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
    );
};
