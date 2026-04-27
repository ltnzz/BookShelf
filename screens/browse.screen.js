import React, { useEffect, useState } from "react";
import {
	View,
	Text,
	FlatList,
	Dimensions,
	StyleSheet,
	StatusBar,
	ActivityIndicator,
} from "react-native";
import { useTheme } from "../hooks/useTheme";
import { getAllShows } from "../services/movie.service";
import ShowCard from "../components/show.card";
import { Ionicons } from "@expo/vector-icons";
import { LAYOUT } from "../constants/layout";
export default function BrowseScreen({ route, navigation }) {
	const { genre } = route.params;
	const { colors, isDarkMode } = useTheme();
	const [movies, setMovies] = useState([]);
	const [loading, setLoading] = useState(true);
	useEffect(() => {
		const fetchByGenre = async () => {
			try {
				setLoading(true);
				const data = await getAllShows();
				const filtered = data
					.map((i) => i.show || i)
					.filter((m) => m.genres?.includes(genre));
				setMovies(filtered);
			} catch (error) {
				console.error(error);
			} finally {
				setLoading(false);
			}
		};
		fetchByGenre();
		navigation.setOptions({
			headerTitle: genre,
			headerTintColor: colors.primary,
			headerTitleStyle: {
				fontWeight: "900",
				textTransform: "capitalize",
			},
		});
	}, [genre, colors.primary]);
	if (loading) {
		return (
			<View
				style={[styles.center, { backgroundColor: colors.background }]}
			>
				<ActivityIndicator size="large" color={colors.primary} />
			</View>
		);
	}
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
				numColumns={3}
				contentContainerStyle={styles.list}
				columnWrapperStyle={styles.columnWrapper}
				showsVerticalScrollIndicator={false}
				ListEmptyComponent={
					<View style={styles.center}>
						<Ionicons name="film-outline" size={50} color="gray" />
						<Text style={{ color: "gray", marginTop: 10 }}>
							Tidak ada film di genre ini.
						</Text>
					</View>
				}
				renderItem={({ item }) => (
					<View style={{ width: LAYOUT.cardWidth3Column }}>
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
		marginBottom: 16,
	},
});
