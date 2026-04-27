import {
    View,
    Text,
    Image,
    ScrollView,
    TouchableOpacity,
    ActivityIndicator,
} from "react-native";
import { useEffect, useState } from "react"; // Pastikan useState di-import
import { useTheme } from "../hooks/useTheme";
import { getShowDetail, getAllShows } from "../services/movie.service";
import CategoryRow from "../components/category.row";
import { useFavorite } from "../hooks/useFavorite";

export default function DetailScreen({ route, navigation }) {
    const { id } = route.params;
    const { colors } = useTheme();

    // 1. TAMBAHIN STATE INI BIAR GAK CRASH
    const [show, setShow] = useState(null);
    const [loading, setLoading] = useState(true);
    const [relatedShows, setRelatedShows] = useState([]);

    const { addFavorite, removeFavorite, isFavorite } = useFavorite();

    // isFav isinya boolean (true/false)
    const isFav = isFavorite(id);

    const toggleFavorite = () => {
        if (isFav) {
            removeFavorite(show.id);
        } else {
            addFavorite(show);
        }
    };

    useEffect(() => {
        const fetchAllData = async () => {
            try {
                setLoading(true);
                const detailData = await getShowDetail(id);
                setShow(detailData);

                const allShowsRaw = await getAllShows();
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
            } finally {
                setLoading(false);
            }
        };

        fetchAllData();
    }, [id]);

    if (loading) {
        return (
            <View
                style={{
                    flex: 1,
                    backgroundColor: colors.background,
                    justifyContent: "center",
                }}
            >
                <ActivityIndicator size="large" color={colors.primary} />
            </View>
        );
    }

    if (!show) return null;

    const cleanSummary = show.summary
        ? show.summary.replace(/<[^>]*>?/gm, "")
        : "Tidak ada sinopsis.";

    return (
        <ScrollView style={{ flex: 1, backgroundColor: colors.background }}>
            <Image
                source={{ uri: show.image?.original || show.image?.medium }}
                style={{ width: "100%", height: 450, resizeMode: "cover" }}
            />

            <View style={{ padding: 20 }}>
                <Text
                    style={{
                        fontSize: 26,
                        fontWeight: "bold",
                        color: colors.text,
                        marginBottom: 5,
                    }}
                >
                    {show.name}
                </Text>

                <Text style={{ fontSize: 14, color: "gray", marginBottom: 15 }}>
                    {show.genres?.join(" • ")}
                </Text>

                <View style={{ flexDirection: "row", marginBottom: 20 }}>
                    <Text style={{ color: colors.text, marginRight: 15 }}>
                        ⭐ {show.rating?.average || "N/A"}
                    </Text>
                    <Text style={{ color: colors.text }}>
                        📅 {show.premiered?.split("-")[0] || "TBA"}
                    </Text>
                </View>

                <TouchableOpacity
                    onPress={toggleFavorite}
                    style={{
                        // 2. GANTI isFavorite JADI isFav
                        backgroundColor: isFav
                            ? "#FF3B30"
                            : colors.primary || "#007AFF",
                        paddingVertical: 14,
                        borderRadius: 12,
                        alignItems: "center",
                        marginBottom: 25,
                    }}
                >
                    {/* 2. GANTI isFavorite JADI isFav */}
                    <Text style={{ color: "white", fontWeight: "bold" }}>
                        {isFav ? "Hapus dari Favorit" : "Tambah ke Favorit"}
                    </Text>
                </TouchableOpacity>

                <Text
                    style={{
                        fontSize: 18,
                        fontWeight: "bold",
                        color: colors.text,
                        marginBottom: 10,
                    }}
                >
                    {" "}
                    Sinopsis{" "}
                </Text>
                <Text
                    style={{
                        fontSize: 14,
                        color: colors.text,
                        lineHeight: 22,
                        opacity: 0.8,
                        marginBottom: 30,
                    }}
                >
                    {cleanSummary}
                </Text>
                <View style={{ marginHorizontal: -20 }}>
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
