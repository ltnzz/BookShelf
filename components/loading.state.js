import { View, ActivityIndicator, StyleSheet, Text } from "react-native";
import { useTheme } from "../hooks/useTheme";

export default function LoadingState({ message = "Memuat data..." }) {
    const { colors } = useTheme();

    return (
        <View
            style={[styles.container, { backgroundColor: colors.background }]}
        >
            <ActivityIndicator size="large" color={colors.primary} />
            <Text style={[styles.text, { color: colors.text }]}>{message}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    text: {
        marginTop: 12,
        fontSize: 14,
        fontWeight: "500",
        opacity: 0.6,
    },
});
