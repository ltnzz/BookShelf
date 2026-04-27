import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useTheme } from "../hooks/useTheme";
import { Feather } from "@expo/vector-icons";

export default function Footer() {
    const { colors, isDarkMode } = useTheme();

    return (
        <View
            style={[
                styles.container,
                { borderTopColor: isDarkMode ? "#2C2C2E" : "#E5E5EA" },
            ]}
        >
            {/* Brand Logo & Name */}
            <View style={styles.brandContainer}>
                <Feather
                    name="film"
                    size={20}
                    color={colors.primary || "#007AFF"}
                    style={{ marginRight: 8 }}
                />
                <Text style={[styles.brandText, { color: colors.text }]}>
                    Moviedex
                </Text>
            </View>

            {/* Links */}
            <View style={styles.linksContainer}>
                {["About Us", "Privacy Policy", "Terms of Service"].map(
                    (item, index) => (
                        <TouchableOpacity
                            key={index}
                            style={{ marginBottom: 10 }}
                        >
                            <Text style={styles.linkText}>{item}</Text>
                        </TouchableOpacity>
                    )
                )}
            </View>

            {/* Copyright */}
            <Text style={styles.copyrightText}>
                © 2026 Moviedex. All rights reserved.
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        paddingVertical: 30,
        paddingHorizontal: 20,
        alignItems: "center",
        borderTopWidth: 1,
        marginBottom: 40
    },
    brandContainer: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 20,
    },
    brandText: {
        fontSize: 18,
        fontWeight: "bold",
        letterSpacing: 1,
    },
    linksContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        width: "100%",
        marginBottom: 25,
        paddingHorizontal: 10,
    },
    linkText: {
        color: "#8E8E93",
        fontSize: 13,
        fontWeight: "500",
    },
    copyrightText: {
        color: "#636366",
        fontSize: 12,
    },
});
