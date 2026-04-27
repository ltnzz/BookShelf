import React from "react";
import {
    View,
    Text,
    FlatList,
    StyleSheet,
    TouchableOpacity,
    Image,
    Dimensions,
    StatusBar,
} from "react-native";
import { useFavorite } from "../hooks/useFavorite";
import { useTheme } from "../hooks/useTheme";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

const { width } = Dimensions.get("window");

const GAP = 16;
const PADDING_SCREEN = 20;
const cardWidth = (width - PADDING_SCREEN * 2 - GAP) / 2;

export default function FavoritesScreen({ navigation }) {
    const { favorites, removeFavorite } = useFavorite();
    const { colors, isDarkMode } = useTheme();

    if (favorites.length === 0) {
        return (
            <View
                style={[styles.center, { backgroundColor: colors.background }]}
            >
                <View
                    style={[
                        styles.iconCircle,
                        { backgroundColor: colors.primary + "15" },
                    ]}
                >
                    <Ionicons
                        name="heart-dislike-outline"
                        size={60}
                        color={colors.primary}
                    />
                </View>
                <Text style={[styles.emptyTitle, { color: colors.text }]}>
                    Belum ada favorit
                </Text>
                <Text style={styles.emptySubtitle}>
                    Film yang kamu simpan akan muncul di sini.
                </Text>
                <TouchableOpacity
                    style={[
                        styles.discoverBtn,
                        { backgroundColor: colors.primary },
                    ]}
                    onPress={() => navigation.navigate("Home")}
                >
                    <Text style={styles.discoverBtnText}>Cari Film</Text>
                </TouchableOpacity>
            </View>
        );
    }

    return (
        <View style={{ flex: 1, backgroundColor: colors.background }}>
            <StatusBar
                barStyle={isDarkMode ? "light-content" : "dark-content"}
            />

            <FlatList
                data={favorites}
                keyExtractor={(item) => item.id.toString()}
                numColumns={2}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.listContainer}
                columnWrapperStyle={styles.columnWrapper} 
                renderItem={({ item }) => (
                    <TouchableOpacity
                        activeOpacity={0.9}
                        style={styles.card}
                        onPress={() =>
                            navigation.navigate("Detail", { id: item.id })
                        }
                    >
                        <View style={styles.imageContainer}>
                            <Image
                                source={{
                                    uri:
                                        item.image?.medium ||
                                        item.image?.original,
                                }}
                                style={styles.poster}
                            />

                            {/* Gradasi Lembut */}
                            <LinearGradient
                                colors={[
                                    "rgba(0,0,0,0.4)",
                                    "transparent",
                                    "rgba(0,0,0,0.8)",
                                ]}
                                style={StyleSheet.absoluteFill}
                            />

                            {/* Rating Badge */}
                            <View style={styles.ratingBadge}>
                                <Ionicons
                                    name="star"
                                    size={10}
                                    color="#F5C518"
                                />
                                <Text style={styles.ratingText}>
                                    {item.rating?.average || "N/A"}
                                </Text>
                            </View>

                            {/* Button Unfavorite */}
                            <TouchableOpacity
                                style={styles.removeBtn}
                                onPress={() => removeFavorite(item.id)}
                            >
                                <Ionicons
                                    name="heart"
                                    size={18}
                                    color="#FF3B30"
                                />
                            </TouchableOpacity>

                            {/* Title Overlay */}
                            <View style={styles.posterInfo}>
                                <Text
                                    style={styles.movieTitle}
                                    numberOfLines={2}
                                >
                                    {item.name}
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
        padding: 40,
    },
    iconCircle: {
        width: 120,
        height: 120,
        borderRadius: 60,
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 20,
    },
    emptyTitle: {
        fontSize: 20,
        fontWeight: "800",
        marginBottom: 8,
    },
    emptySubtitle: {
        fontSize: 14,
        color: "gray",
        textAlign: "center",
        lineHeight: 20,
        marginBottom: 25,
    },
    discoverBtn: {
        paddingHorizontal: 30,
        paddingVertical: 12,
        borderRadius: 25,
    },
    discoverBtnText: {
        color: "white",
        fontWeight: "700",
    },
    listContainer: {
        paddingTop: 110,
        paddingHorizontal: PADDING_SCREEN,
        paddingBottom: 100,
    },
    columnWrapper: {
        justifyContent: "space-between",
        marginBottom: GAP,
    },
    card: {
        width: cardWidth,
        borderRadius: 12,
        overflow: "hidden",
        backgroundColor: "#111",
        elevation: 5,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
    },
    imageContainer: {
        width: "100%",
        aspectRatio: 2 / 3,
        position: "relative",
    },
    poster: {
        width: "100%",
        height: "100%",
        resizeMode: "cover",
    },
    ratingBadge: {
        position: "absolute",
        top: 8,
        left: 8,
        backgroundColor: "rgba(0,0,0,0.6)",
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 6,
        paddingVertical: 3,
        borderRadius: 6,
    },
    ratingText: {
        color: "#fff",
        fontSize: 10,
        fontWeight: "800",
        marginLeft: 4,
    },
    removeBtn: {
        position: "absolute",
        top: 8,
        right: 8,
        width: 30,
        height: 30,
        borderRadius: 15,
        backgroundColor: "rgba(255,255,255,0.9)",
        justifyContent: "center",
        alignItems: "center",
    },
    posterInfo: {
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        padding: 10,
    },
    movieTitle: {
        color: "#fff",
        fontSize: 12,
        fontWeight: "800",
        textShadowColor: "rgba(0, 0, 0, 0.8)",
        textShadowOffset: { width: 0, height: 1 },
        shadowRadius: 4,
    },
});
