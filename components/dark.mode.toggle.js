import { Pressable } from "react-native";
import { useTheme } from "../hooks/useTheme";
import { Feather } from "@expo/vector-icons";

export default function ThemeToggleButton() {
    const { toggleTheme, isDarkMode, colors } = useTheme();

    return (
        <Pressable
            onPress={toggleTheme}
            style={{
                padding: 6,
                backgroundColor: isDarkMode ? "#2C2C2E" : "#F2F2F7", 
                borderRadius: 20,
            }}
        >
            <Feather
                name={isDarkMode ? "sun" : "moon"}
                size={23}
                color={colors.text}
            />
        </Pressable>
    );
}
