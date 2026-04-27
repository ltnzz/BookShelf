import { TouchableOpacity, Image, StyleSheet } from "react-native";
import { useTheme } from "../hooks/useTheme";

export default function ShowCard({ item, onPress }) {
    const { colors } = useTheme();

    return (
        <TouchableOpacity
            style={[
                styles.card,
                { borderColor: colors.border || "#E1E1E1", borderWidth: 0.5 },
            ]}
            onPress={onPress}
            activeOpacity={0.9}
        >
            <Image
                source={{
                    uri:
                        item.image?.medium ||
                        "https://via.placeholder.com/210x295?text=No+Image",
                }}
                style={styles.image}
            />
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    card: {
        width: "100%",
        borderRadius: 12,
        overflow: "hidden", // Supaya gambar tetep ngikutin border radius card
        backgroundColor: "#E5E5EA",
        // Efek bayangan halus
        elevation: 2,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
    },
    image: {
        width: "100%",
        aspectRatio: 2 / 3,
        resizeMode: "cover",
    },
});
