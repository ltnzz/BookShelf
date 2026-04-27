import { View, Text, ActivityIndicator, FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useEffect, useState } from "react";
import { useTheme } from "../hooks/useTheme";
import { getAllShows } from "../services/movie.service";
import Banner from "../components/banner";
import CategoryRow from "../components/category.row";
import Footer from "../components/footer";

export default function HomeScreen({ navigation }) {
    const { colors } = useTheme();

    const [shows, setShows] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [refreshing, setRefreshing] = useState(false);

    const fetchShows = async () => {
        try {
            setError(null);
            const rawData = await getAllShows();

            const normalizedShows = rawData.map((item) => item.show || item);
            setShows(normalizedShows);

            const allGenres = [
                ...new Set(
                    normalizedShows.flatMap((show) => show.genres || [])
                ),
            ];
            setCategories(allGenres);
        } catch (err) {
            setError("Gagal memuat data");
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useEffect(() => {
        fetchShows();
    }, []);

    if (loading) {
        return (
            <SafeAreaView
                style={{
                    flex: 1,
                    backgroundColor: colors.background,
                    justifyContent: "center",
                }}
            >
                <ActivityIndicator size="large" color={colors.primary} />
            </SafeAreaView>
        );
    }

    if (error) {
        return (
            <SafeAreaView
                style={{
                    flex: 1,
                    backgroundColor: colors.background,
                    justifyContent: "center",
                    alignItems: "center",
                }}
            >
                <Text style={{ color: colors.text }}>{error}</Text>
            </SafeAreaView>
        );
    }
    const bannerData = shows.slice(0, 5);

    return (
        <SafeAreaView
            style={{ flex: 1, backgroundColor: colors.background }}
            edges={["right", "bottom", "left"]}
        >
            <FlatList
                data={categories}
                keyExtractor={(item) => item}
                showsVerticalScrollIndicator={false}
                ListHeaderComponent={<Banner data={bannerData} />}
                ListFooterComponent={Footer}
                refreshing={refreshing}
                onRefresh={() => {
                    setRefreshing(true);
                    fetchShows();
                }}
                renderItem={({ item: genre }) => {
                    const categoryShows = shows.filter((show) =>
                        show.genres?.includes(genre)
                    );

                    return (
                        <CategoryRow
                            title={genre}
                            data={categoryShows}
                            navigation={navigation}
                        />
                    );
                }}
            />
        </SafeAreaView>
    );
}