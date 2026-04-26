import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";

export default function ShowCard({ item, onPress }) {
    return (
        <TouchableOpacity style={styles.card} onPress={onPress}>
            <Image source={{ uri: item.image?.medium }} style={styles.image} />
            <Text numberOfLines={1} style={styles.title}>
                {item.name}
            </Text>
            <Text style={styles.rating}>{item.rating?.average ?? "N/A"}</Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    card: {
        flex: 1,
        margin: 8,
    },
    image: {
        height: 180,
        borderRadius: 12,
    },
    title: {
        marginTop: 5,
        fontWeight: "600",
    },
    rating: {
        fontSize: 12,
        color: "gray",
    },
});
