import React, { useEffect, useState } from "react";
import {
	View,
	Text,
	FlatList,
	StyleSheet,
	StatusBar,
	ActivityIndicator,
	Dimensions,
} from "react-native";
import { useTheme } from "../hooks/useTheme";
import { getAllShows } from "../services/movie.service";
import ShowCard from "../components/show.card";
import { Ionicons } from "@expo/vector-icons";
import { LAYOUT } from "../constants/layout";
import LoadingState from "../components/loading.state";
import ErrorState from "../components/error.state";

export default function BrowseScreen({ route, navigation }) {
	const { genre } = route.params || { genre: "Movies" };
	const { colors, isDarkMode } = useTheme();
	const [movies, setMovies] = useState([]);
	const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

	const fetchByGenre = async () => {
		try {
			setLoading(true);
			const data = await getAllShows();
			const filtered = data
				.map((i) => i.show || i)
				.filter((m) => m.genres?.includes(genre));
			setMovies(filtered);
		} catch (error) {
			setError(error.message)
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		fetchByGenre();
		navigation.setOptions({ headerTitle: genre });
	}, [genre]);

	if (loading) return <LoadingState />;
	if (error) return <ErrorState message={error} onRetry={fetchByGenre} />;

	return (
		<View
			style={[styles.container, { backgroundColor: colors.background }]}
		>
			<StatusBar
				barStyle={isDarkMode ? "light-content" : "dark-content"}
			/>

			<FlatList
				data={movies}
				keyExtractor={(item) => item.id.toString()}
				numColumns={numColumns}
				contentContainerStyle={styles.list}
				columnWrapperStyle={styles.columnWrapper}
				showsVerticalScrollIndicator={false}
				ListEmptyComponent={
					<View style={styles.emptyContainer}>
						<Ionicons name="film-outline" size={50} color="gray" />
						<Text style={{ color: "gray", marginTop: 10 }}>
							Tidak ada film.
						</Text>
					</View>
				}
				renderItem={({ item }) => (
					<View
						style={{
							width: LAYOUT.cardWidth3Column,
							marginBottom: gap + 5,
						}}
					>
						<ShowCard
							item={item}
							onPress={() =>
								navigation.navigate("Detail", { id: item.id })
							}
						/>
					</View>
				)}
			/>
		</View>
	);
}

const styles = StyleSheet.create({
	container: { flex: 1 },
	center: { flex: 1, justifyContent: "center", alignItems: "center" },
	list: {
		paddingHorizontal: LAYOUT.padding,
		paddingTop: 110,
		paddingBottom: 40,
	},
	columnWrapper: {
		justifyContent: "flex-start",
		gap: LAYOUT.gap,
	},
	emptyContainer: {
		marginTop: 100,
		alignItems: "center",
	},
});
