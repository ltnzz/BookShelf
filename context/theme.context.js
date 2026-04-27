import { createContext, useState, useEffect, useMemo } from "react";
import { useColorScheme } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const ThemeContext = createContext();
const darkColors = {
    background: "#0F090B",
    text: "#FCE4EC",
    card: "#1A0F13",
    border: "#2D1621",
    primary: "#FF8EBE",
    tabActive: "#FF8EBE",
    tabInactive: "#725A65",
    tabBlur: "dark",
};

const lightColors = {
    background: "#FFF0F5",
    text: "#4A2C3A",
    card: "#FFFFFF",
    border: "#FFD1E3",
    primary: "#FF4D94",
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
