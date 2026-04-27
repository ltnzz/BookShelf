import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Feather } from "@expo/vector-icons";
import { useTheme } from "../hooks/useTheme";

export default function ErrorState({ message, onRetry }) {
    const { colors } = useTheme();

    return (
        <View
            style={[styles.container, { backgroundColor: colors.background }]}
        >
            <Feather name="alert-circle" size={50} color={colors.primary} />
            <Text style={[styles.title, { color: colors.text }]}>
                Oops! Terjadi Kesalahan
            </Text>
            <Text style={styles.message}>
                {message || "Gagal mengambil data dari server."}
            </Text>

            {onRetry && (
                <TouchableOpacity
                    style={[styles.button, { backgroundColor: colors.primary }]}
                    onPress={onRetry}
                >
                    <Text style={styles.buttonText}>Coba Lagi</Text>
                </TouchableOpacity>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 40,
    },
    title: {
        fontSize: 18,
        fontWeight: "bold",
        marginTop: 15,
    },
    message: {
        textAlign: "center",
        color: "gray",
        marginTop: 8,
        marginBottom: 20,
        lineHeight: 20,
    },
    button: {
        paddingHorizontal: 25,
        paddingVertical: 12,
        borderRadius: 25,
    },
    buttonText: {
        color: "white",
        fontWeight: "600",
    },
});
