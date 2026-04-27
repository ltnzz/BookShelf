import {
    View,
    Text,
    FlatList,
    StyleSheet,
    TouchableOpacity,
    Image,
    Dimensions,
} from "react-native";
import { useFavorite } from "../hooks/useFavorite";
import { useTheme } from "../hooks/useTheme";
import { Ionicons, Feather } from "@expo/vector-icons";

const { width } = Dimensions.get("window");
const cardWidth = (width - 48) / 2; // Menyesuaikan lebar layar untuk 2 kolom

export default function FavoritesScreen({ navigation }) {
    const { favorites, removeFavorite } = useFavorite();
    const { colors } = useTheme();

    if (favorites.length === 0) {
        return (
            <View
                style={[styles.center, { backgroundColor: colors.background }]}
            >
                <Feather name="heart" size={50} color="gray" />
                <Text style={{ color: "gray", marginTop: 10 }}>
                    Belum ada film favorit.
                </Text>
            </View>
        );
    }

    return (
        <View style={{ flex: 1, backgroundColor: colors.background }}>
            <FlatList
                data={favorites}
                keyExtractor={(item) => item.id.toString()}
                numColumns={2}
                contentContainerStyle={styles.listContainer}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        style={[
                            styles.card,
                            { backgroundColor: colors.card || "#1C1C1E" },
                        ]}
                        onPress={() =>
                            navigation.navigate("Detail", { id: item.id })
                        }
                    >
                        {/* Poster Section */}
                        <View style={styles.imageContainer}>
                            <Image
                                source={{
                                    uri:
                                        item.image?.medium ||
                                        "https://via.placeholder.com/150",
                                }}
                                style={styles.poster}
                            />
                            {/* Love Button di Pojok Kanan Atas */}
                            <TouchableOpacity
                                style={styles.favoriteBadge}
                                onPress={() => removeFavorite(item.id)}
                            >
                                <Ionicons
                                    name="heart"
                                    size={18}
                                    color="#FF3B30"
                                />
                            </TouchableOpacity>
                        </View>

                        {/* Info Section di Bawah Poster */}
                        <View style={styles.info}>
                            <Text
                                style={[styles.title, { color: colors.text }]}
                                numberOfLines={1}
                            >
                                {item.name}
                            </Text>
                            <View style={styles.meta}>
                                <Text style={styles.rating}>
                                    ⭐ {item.rating?.average || "N/A"}
                                </Text>
                            </View>
                        </View>
                    </TouchableOpacity>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    center: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    listContainer: {
        paddingTop: 110, // Agar tidak tertutup header transparan
        paddingHorizontal: 16,
        paddingBottom: 30,
    },
    card: {
        width: cardWidth,
        margin: 8,
        borderRadius: 16,
        overflow: "hidden",
        elevation: 4,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
    },
    imageContainer: {
        position: "relative",
        width: "100%",
        aspectRatio: 2 / 3,
    },
    poster: {
        width: "100%",
        height: "100%",
        resizeMode: "cover",
    },
    favoriteBadge: {
        position: "absolute",
        top: 8,
        right: 8,
        backgroundColor: "rgba(255, 255, 255, 0.9)",
        width: 32,
        height: 32,
        borderRadius: 16,
        justifyContent: "center",
        alignItems: "center",
        zIndex: 2,
    },
    info: {
        padding: 10,
    },
    title: {
        fontSize: 14,
        fontWeight: "bold",
        marginBottom: 4,
    },
    meta: {
        flexDirection: "row",
        alignItems: "center",
    },
    rating: {
        fontSize: 12,
        color: "#F5C518",
        fontWeight: "600",
    },
});
