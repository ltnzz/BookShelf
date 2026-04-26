import { createContext, useState, useEffect, useMemo } from "react";
import { useColorScheme } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const ThemeContext = createContext();
const darkColors = {
    background: "#121212",
    text: "#F5F5F5",

    card: "#1E1E1E",

    tabActive: "#FFFFFF",
    tabInactive: "#ffffff80",
    tabBlur: "dark",
};
const lightColors = {
    background: "#FFCEE3",
    text: "#2C3947",

    card: "#FFFFFF",

    tabActive: "#FFFFFF",
    tabInactive: "#ffffff99",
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

