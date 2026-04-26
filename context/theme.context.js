import { createContext, useState, useEffect, useMemo, use } from "react";
import { useColorScheme } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const ThemeContext = createContext();

export const darkColors = {
    tabActive: "#F5F5F5",
    tabInactive: "#f5f5f59c",
    tabBlur: "dark",
};

export const lightColors = {
    tabActive: "#F5F5F5",
    tabInactive: "#f5f5f59c",
    tabBlur: "light",
};

export const ThemeProvider = ({ children }) => {
    const systemColorScheme = useColorScheme();
    const [isDarkMode, setIsDarkMode] = useState(false);

    useEffect(() => {
        const loadTheme = async () => {
            const savedTheme = await AsyncStorage.getItem("theme");
            setIsDarkMode(
                savedTheme !== null
                    ? savedTheme === "dark"
                    : systemColorScheme === "dark"
            );
        };
        loadTheme();
    }, [systemColorScheme]);

    const toggleTheme = async () => {
        setIsDarkMode((prev) => {
            const newTheme = !prev;
            AsyncStorage.setItem("theme", newTheme ? "dark" : "light");
            return newTheme;
        });
    };

    const colors = isDarkMode ? darkColors : lightColors;

    const contextValue = useMemo(
        () => ({
            isDarkMode,
            toggleTheme,
            colors,
        }),
        [isDarkMode, colors]
    );

    return (
        <ThemeContext.Provider value={contextValue}>
            {children}
        </ThemeContext.Provider>
    );
};
