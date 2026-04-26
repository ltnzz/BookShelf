import { Pressable, Text } from "react-native";
import { useTheme } from "../hooks/useTheme";

export default function ThemeToggleButton() {
    const { toggleTheme, isDarkMode } = useTheme();

    return (
        <Pressable
            onPress={toggleTheme}
            style={{
                marginRight: 15,
                padding: 6,
            }}
        >
            <Text style={{ fontSize: 18 }}>{isDarkMode ? "☀️" : "🌙"}</Text>
        </Pressable>
    );
}
