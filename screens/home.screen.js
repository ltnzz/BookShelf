import React, { useEffect, useState, useMemo } from "react";
import { View, FlatList, StatusBar, StyleSheet } from "react-native";
import { useTheme } from "../hooks/useTheme";
import { getAllShows } from "../services/movie.service";
import Banner from "../components/banner";
import CategoryRow from "../components/category.row";
import Footer from "../components/footer";
import LoadingState from "../components/loading.state";
import ErrorState from "../components/error.state";
import { LinearGradient } from "expo-linear-gradient";

export default function HomeScreen({ navigation }) {
    const { colors, isDarkMode } = useTheme();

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
            setCategories(allGenres.slice(0, 12));
        } catch (err) {
            setError("Gagal memuat katalog film.");
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useEffect(() => {
        fetchShows();
    }, []);

    const bannerData = useMemo(() => {
        return shows
            .filter((s) => s.image?.original)
            .sort((a, b) => (b.rating?.average || 0) - (a.rating?.average || 0))
            .slice(0, 6);
    }, [shows]);

    const trendingShows = useMemo(() => {
        return shows
            .slice()
            .sort((a, b) => (b.rating?.average || 0) - (a.rating?.average || 0))
            .slice(0, 10);
    }, [shows]);

    if (loading) return <LoadingState />;
    if (error) return <ErrorState message={error} onRetry={fetchShows} />;

    return (
        <View
            style={[styles.container, { backgroundColor: colors.background }]}
        >
            <StatusBar
                barStyle="light-content"
                transparent
                translucent
            />

            <LinearGradient
                colors={["rgba(0,0,0,0.7)", "transparent"]}
                style={styles.topGradient}
                pointerEvents="none"
            />

            <FlatList
                data={categories}
                keyExtractor={(item) => item}
                showsVerticalScrollIndicator={false}
                ListHeaderComponent={
                    <View>
                        <Banner data={bannerData} navigation={navigation} />
                        <View style={styles.trendingSection}>
                            <CategoryRow
                                title="Top 10 Hari Ini"
                                data={trendingShows}
                                navigation={navigation}
                            />
                        </View>
                    </View>
                }
                ListFooterComponent={
                    <View style={styles.footerWrapper}>
                        <Footer />
                    </View>
                }
                refreshing={refreshing}
                onRefresh={() => {
                    setRefreshing(true);
                    fetchShows();
                }}
                removeClippedSubviews={true}
                maxToRenderPerBatch={5}
                windowSize={10}
                contentContainerStyle={styles.listPadding}
                renderItem={({ item: genre }) => {
                    const categoryShows = shows.filter((show) =>
                        show.genres?.includes(genre)
                    );

                    return (
                        <View style={styles.rowWrapper}>
                            <CategoryRow
                                title={genre}
                                data={categoryShows}
                                navigation={navigation}
                            />
                        </View>
                    );
                }}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    topGradient: {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        height: 120,
        zIndex: 10,
    },
    trendingSection: {
        marginTop: -40,
        marginBottom: 10,
    },
    rowWrapper: {
        marginBottom: 15,
    },
    footerWrapper: {
        marginTop: 30,
        paddingBottom: 50,
    },
    listPadding: {
        paddingBottom: 20,
    },
});
