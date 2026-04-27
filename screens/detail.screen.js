import React, { useEffect, useState } from "react";
import {
    View,
    Text,
    Image,
    ScrollView,
    StyleSheet,
    Dimensions,
    FlatList,
    TouchableOpacity,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Feather, Ionicons } from "@expo/vector-icons";
import { useTheme } from "../hooks/useTheme";
import { getShowDetail, getAllShows, getCast } from "../services/movie.service";
import { useFavorite } from "../hooks/useFavorite";
import CategoryRow from "../components/category.row";
import LoadingState from "../components/loading.state";
import ErrorState from "../components/error.state";

const { width } = Dimensions.get("window");

export default function DetailScreen({ route, navigation }) {
    const { id } = route.params;
    const { colors, isDarkMode } = useTheme();
    const { addFavorite, removeFavorite, isFavorite } = useFavorite();

    const [show, setShow] = useState(null);
    const [cast, setCast] = useState([]);
    const [relatedShows, setRelatedShows] = useState([]);
    const [mainLoading, setMainLoading] = useState(true);
    const [error, setError] = useState(null);

    const isFav = isFavorite(id);

    const fetchAllData = async () => {
        try {
            setMainLoading(true);
            setError(null);

            const detailData = await getShowDetail(id);
            if (!detailData) throw new Error("Film tidak ditemukan");
            setShow(detailData);

            navigation.setParams({ showData: detailData });

            const [castData, allShowsRaw] = await Promise.all([
                getCast(id).catch(() => []),
                getAllShows().catch(() => []),
            ]);

            setCast(castData.slice(0, 10));

            const allShows = allShowsRaw.map((item) => item.show || item);
            const recommended = allShows.filter(
                (item) =>
                    item.id !== detailData.id &&
                    item.genres?.some((genre) =>
                        detailData.genres?.includes(genre)
                    )
            );
            setRelatedShows(recommended);
        } catch (err) {
            console.error(err);
            setError("Gagal memuat detail film. Cek koneksi internet.");
        } finally {
            setMainLoading(false);
        }
    };

    useEffect(() => {
        fetchAllData();
    }, [id]);

    const toggleFavorite = () => {
        if (!show) return;
        isFav ? removeFavorite(show.id) : addFavorite(show);
    };

    if (mainLoading) return <LoadingState message="Menyiapkan info film..." />;
    if (error) return <ErrorState message={error} onRetry={fetchAllData} />;
    if (!show) return null;

    const cleanSummary = show.summary
        ? show.summary.replace(/<[^>]*>?/gm, "")
        : "Tidak ada sinopsis.";

    return (
        <ScrollView
            style={[styles.container, { backgroundColor: colors.background }]}
        >
            <View style={styles.imageContainer}>
                <Image
                    source={{ uri: show.image?.original || show.image?.medium }}
                    style={styles.mainImage}
                />
                <LinearGradient
                    colors={[
                        "transparent",
                        "rgba(0,0,0,0.5)",
                        colors.background,
                    ]}
                    style={styles.gradient}
                />
            </View>

            <View style={styles.contentContainer}>
                <Text style={[styles.title, { color: colors.text }]}>
                    {show.name}
                </Text>

                <View style={styles.metaRow}>
                    <View
                        style={[
                            styles.badge,
                            { backgroundColor: colors.primary },
                        ]}
                    >
                        <Text style={styles.badgeText}>{show.type}</Text>
                    </View>
                    <View style={styles.iconInfo}>
                        <Ionicons name="star" size={16} color="#F5C518" />
                        <Text style={[styles.metaText, { color: colors.text }]}>
                            {show.rating?.average || "N/A"}
                        </Text>
                    </View>
                    <View style={styles.iconInfo}>
                        <Feather
                            name="calendar"
                            size={16}
                            color={colors.text}
                            style={{ opacity: 0.6 }}
                        />
                        <Text style={[styles.metaText, { color: colors.text }]}>
                            {show.premiered?.split("-")[0] || "TBA"}
                        </Text>
                    </View>
                </View>

                <View
                    style={[
                        styles.actionRow,
                        {
                            backgroundColor: isDarkMode
                                ? "rgba(255,255,255,0.06)"
                                : "rgba(0,0,0,0.03)",
                        },
                    ]}
                >
                    <View style={styles.leftAction}>
                        <TouchableOpacity
                            onPress={toggleFavorite}
                            style={[
                                styles.favButton,
                                {
                                    backgroundColor: isFav
                                        ? colors.primary
                                        : "transparent",
                                    borderColor: colors.primary,
                                },
                            ]}
                        >
                            <Ionicons
                                name={isFav ? "heart" : "heart-outline"}
                                size={22}
                                color={isFav ? "#FFF" : colors.primary}
                            />
                            <Text
                                style={[
                                    styles.actionText,
                                    { color: isFav ? "#FFF" : colors.text },
                                ]}
                            >
                                {isFav ? "Saved" : "Favorite"}
                            </Text>
                        </TouchableOpacity>
                    </View>

                    <View style={styles.divider} />

                    <View style={styles.rightAction}>
                        <View style={styles.infoItem}>
                            <Feather
                                name="clock"
                                size={14}
                                color={colors.primary}
                            />
                            <Text
                                style={[
                                    styles.infoValue,
                                    { color: colors.text },
                                ]}
                                numberOfLines={1}
                            >
                                {show.schedule?.days?.[0] || "Daily"} •{" "}
                                {show.schedule?.time || "N/A"}
                            </Text>
                        </View>
                        <View style={styles.infoItem}>
                            <Feather
                                name="globe"
                                size={14}
                                color={colors.primary}
                            />
                            <Text
                                style={[
                                    styles.infoValue,
                                    { color: colors.text },
                                ]}
                                numberOfLines={1}
                            >
                                {show.language || "English"} •{" "}
                                {show.runtime ? `${show.runtime}m` : "N/A"}
                            </Text>
                        </View>
                    </View>
                </View>

                <Text style={[styles.sectionTitle, { color: colors.text }]}>
                    Pemain Utama
                </Text>
                <FlatList
                    data={cast}
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    keyExtractor={(item, index) => index.toString()}
                    contentContainerStyle={styles.castList}
                    renderItem={({ item }) => (
                        <View style={styles.castCard}>
                            <View
                                style={[
                                    styles.avatarContainer,
                                    { borderColor: colors.border },
                                ]}
                            >
                                <Image
                                    source={{
                                        uri:
                                            item.person?.image?.medium ||
                                            "https://via.placeholder.com/100",
                                    }}
                                    style={styles.castImage}
                                />
                            </View>
                            <Text
                                style={[
                                    styles.castName,
                                    { color: colors.text },
                                ]}
                                numberOfLines={1}
                            >
                                {item.person?.name}
                            </Text>
                        </View>
                    )}
                />

                <Text
                    style={[
                        styles.sectionTitle,
                        { color: colors.text, marginTop: 20 },
                    ]}
                >
                    Sinopsis
                </Text>
                <Text style={[styles.summary, { color: colors.text }]}>
                    {cleanSummary}
                </Text>

                <View style={styles.recommendationWrapper}>
                    <CategoryRow
                        title="Mungkin Kamu Suka"
                        data={relatedShows}
                        navigation={navigation}
                    />
                </View>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    imageContainer: {
        width: width,
        height: 550, 
        position: "relative",
    },
    mainImage: {
        width: "100%",
        height: "100%",
        resizeMode: "cover",
    },
    gradient: {
        position: "absolute",
        bottom: 0,
        width: "100%",
        height: "60%",
    },

    contentContainer: {
        paddingHorizontal: 20,
        marginTop: -50,
    },
    title: {
        fontSize: 34,
        fontWeight: "900",
        marginBottom: 12,
        letterSpacing: -0.5,
    },
    metaRow: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 25,
    },
    iconInfo: {
        flexDirection: "row",
        alignItems: "center",
        marginLeft: 18,
    },
    badge: {
        paddingHorizontal: 12,
        paddingVertical: 5,
        borderRadius: 6,
    },
    badgeText: {
        color: "white",
        fontSize: 11,
        fontWeight: "800",
        textTransform: "uppercase",
    },
    metaText: {
        fontSize: 15,
        fontWeight: "700",
        marginLeft: 6,
    },

    actionRow: {
        flexDirection: "row",
        alignItems: "center",
        padding: 16,
        borderRadius: 20,
        marginBottom: 35,
        borderWidth: 1,
        borderColor: "rgba(128,128,128,0.15)",
    },
    leftAction: {
        flex: 1,
        justifyContent: "center",
    },
    favButton: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        paddingVertical: 10,
        paddingHorizontal: 12,
        borderRadius: 12,
        borderWidth: 1.5,
        alignSelf: "flex-start",
    },
    actionText: {
        marginLeft: 8,
        fontSize: 14,
        fontWeight: "800",
    },
    divider: {
        width: 1,
        height: 40,
        backgroundColor: "rgba(128,128,128,0.2)",
        marginHorizontal: 15,
    },
    rightAction: {
        flex: 1.4,
        justifyContent: "center",
    },
    infoItem: {
        flexDirection: "row",
        alignItems: "center",
        marginVertical: 2,
    },
    infoValue: {
        fontSize: 12,
        fontWeight: "700",
        marginLeft: 8,
        opacity: 0.9,
    },
    divider: {
        width: 1,
        height: 35,
        backgroundColor: "rgba(128,128,128,0.25)",
        marginHorizontal: 10,
    },

    sectionTitle: {
        fontSize: 22,
        fontWeight: "900",
        marginBottom: 18,
        letterSpacing: 0.3,
    },
    castList: {
        paddingRight: 20,
    },
    castCard: {
        width: 90,
        marginRight: 16,
        alignItems: "center",
    },
    avatarContainer: {
        width: 76,
        height: 76,
        borderRadius: 38,
        borderWidth: 2,
        padding: 3,
        marginBottom: 10,
        backgroundColor: "transparent",
    },
    castImage: {
        width: "100%",
        height: "100%",
        borderRadius: 35,
        backgroundColor: "#333",
    },
    castName: {
        fontSize: 12,
        fontWeight: "700",
        textAlign: "center",
        width: "100%",
    },
    characterName: {
        fontSize: 11,
        color: "gray",
        textAlign: "center",
        width: "100%",
        marginTop: 2,
        fontStyle: "italic",
    },

    summary: {
        fontSize: 16,
        lineHeight: 26,
        opacity: 0.85,
        marginBottom: 40,
        textAlign: "justify",
    },
    recommendationWrapper: {
        marginHorizontal: -20,
        marginTop: 10,
        paddingBottom: 60,
    },
});
