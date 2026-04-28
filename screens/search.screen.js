import React, { useState, useEffect } from "react";
import {
	View,
	Text,
	TextInput,
	FlatList,
	StyleSheet,
	ActivityIndicator,
	TouchableOpacity,
	ScrollView,
	Image,
} from "react-native";
import { searchShows, getAllShows } from "../services/movie.service";
import { useTheme } from "../hooks/useTheme";
import ShowCard from "../components/show.card";
import { Feather, Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { LAYOUT } from "../constants/layout";
import { useSearch } from "../hooks/useSearch";
import LoadingState from "../components/loading.state";
import ErrorState from "../components/error.state";

export default function SearchScreen({ navigation }) {
	const { colors, isDarkMode } = useTheme();

	const { history, saveSearch, deleteHistory } = useSearch();

	const [query, setQuery] = useState("");
	const [results, setResults] = useState([]);
	const [loading, setLoading] = useState(false);
	const [discovery, setDiscovery] = useState([]);
	const [error, setError] = useState(null);

	useEffect(() => {
		const loadDiscovery = async () => {
			try {
				const allShows = await getAllShows();
				setDiscovery(
					allShows
						.map((i) => i.show || i)
						.filter((s) => s.rating?.average && s.image?.medium)
						.slice(0, 10)
				);
			} catch (error) {
				setError(error.message);
			}
		};
		loadDiscovery();
	}, []);

	const handleSearch = async (text) => {
		const searchText = text || query;
		if (searchText.length < 3) return;

		setLoading(true);

		saveSearch(searchText);

		try {
			const data = await searchShows(searchText);
			setResults(data.map((item) => item.show));
		} catch (error) {
			setError(error.message);
		} finally {
			setLoading(false);
		}
	};

	const clearSearch = () => {
		setQuery("");
		setResults([]);
	};

	if (loading) return <LoadingState />;
	if (error) return <ErrorState message={error} onRetry={handleSearch} />;

	return (
		<View
			style={[styles.container, { backgroundColor: colors.background }]}
		>
			<View style={styles.headerContainer}>
				<View
					style={[
						styles.inputWrapper,
						{ backgroundColor: isDarkMode ? "#1A0F13" : "#FCE4EC" },
					]}
				>
					<Feather
						name="search"
						size={20}
						color={colors.primary}
						style={{ marginLeft: 15 }}
					/>
					<TextInput
						style={[styles.input, { color: colors.text }]}
						placeholder="Search for movies or TV series..."
						placeholderTextColor={
							isDarkMode ? "#725A65" : "#A68A99"
						}
						value={query}
						onChangeText={setQuery}
						onSubmitEditing={() => handleSearch()}
						returnKeyType="search"
					/>
					{query.length > 0 && (
						<TouchableOpacity
							onPress={clearSearch}
							style={{ marginRight: 15 }}
						>
							<Ionicons
								name="close-circle"
								size={22}
								color={colors.primary}
							/>
						</TouchableOpacity>
					)}
				</View>
			</View>

			{loading ? (
				<View style={styles.center}>
					<ActivityIndicator color={colors.primary} size="large" />
				</View>
			) : query.length >= 3 ? (
				<FlatList
					data={results}
					numColumns={2}
					keyExtractor={(item, index) => `${item.id}-${index}`}
					contentContainerStyle={styles.listContainer}
					columnWrapperStyle={styles.columnWrapper}
					renderItem={({ item }) => (
						<View style={{ width: LAYOUT.cardWidth2Column }}>
							<ShowCard
								item={item}
								onPress={() =>
									navigation.navigate("Detail", {
										id: item.id,
									})
								}
							/>
						</View>
					)}
				/>
			) : (
				<ScrollView
					contentContainerStyle={styles.scrollContainer}
					showsVerticalScrollIndicator={false}
				>
					{history.length > 0 && (
						<View style={styles.section}>
							<View style={styles.sectionHeader}>
								<Text
									style={[
										styles.sectionTitle,
										{ color: colors.text },
									]}
								>
									Recent Searches
								</Text>
								<TouchableOpacity
									onPress={deleteHistory}
									style={styles.trashBtn}
								>
									<Feather
										name="trash-2"
										size={18}
										color="#FF3B30"
									/>
								</TouchableOpacity>
							</View>
							<View style={styles.historyChips}>
								{history.map((item, idx) => (
									<TouchableOpacity
										key={idx}
										style={[
											styles.chip,
											{
												backgroundColor: isDarkMode
													? "#2D1621"
													: "#FFD1E3",
											},
										]}
										onPress={() => {
											setQuery(item);
											handleSearch(item);
										}}
									>
										<Feather
											name="clock"
											size={12}
											color={colors.primary}
										/>
										<Text
											style={[
												styles.chipText,
												{ color: colors.text },
											]}
										>
											{item}
										</Text>
									</TouchableOpacity>
								))}
							</View>
						</View>
					)}

					<View style={styles.section}>
						<Text
							style={[
								styles.sectionTitle,
								{ color: colors.text },
							]}
						>
							Suggestions for You
						</Text>
						<FlatList
							data={discovery}
							horizontal
							showsHorizontalScrollIndicator={false}
							keyExtractor={(item) => item.id.toString()}
							contentContainerStyle={{
								paddingTop: 15,
								paddingRight: 20,
							}}
							renderItem={({ item }) => (
								<TouchableOpacity
									activeOpacity={0.9}
									style={styles.discoveryCard}
									onPress={() =>
										navigation.navigate("Detail", {
											id: item.id,
										})
									}
								>
									<View style={styles.discoveryImageWrapper}>
										<Image
											source={{ uri: item.image?.medium }}
											style={styles.discoveryImage}
										/>
										<LinearGradient
											colors={[
												"transparent",
												"rgba(0,0,0,0.8)",
											]}
											style={StyleSheet.absoluteFill}
										/>
										<View style={styles.discoveryRatingTag}>
											<Ionicons
												name="star"
												size={10}
												color="#F5C518"
											/>
											<Text style={styles.ratingText}>
												{item.rating?.average || "N/A"}
											</Text>
										</View>
									</View>
									<Text
										style={[
											styles.discoveryTitle,
											{ color: colors.text },
										]}
										numberOfLines={1}
									>
										{item.name}
									</Text>
									<Text style={styles.discoverySub}>
										{item.genres?.[0]} •{" "}
										{item.premiered?.split("-")[0]}
									</Text>
								</TouchableOpacity>
							)}
						/>
					</View>
				</ScrollView>
			)}
		</View>
	);
}

const styles = StyleSheet.create({
	container: { flex: 1 },
	headerContainer: {
		paddingTop: 110,
		paddingHorizontal: 20,
		paddingBottom: 20,
	},
	inputWrapper: {
		flexDirection: "row",
		alignItems: "center",
		borderRadius: 15,
		height: 55,
	},
	input: { flex: 1, paddingHorizontal: 12, fontSize: 16, fontWeight: "600" },
	scrollContainer: { paddingHorizontal: 20, paddingBottom: 100 },
	section: { marginBottom: 30 },
	sectionHeader: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		marginBottom: 15,
	},
	sectionTitle: { fontSize: 20, fontWeight: "900", letterSpacing: 0.5 },
	trashBtn: { padding: 5 },
	historyChips: { flexDirection: "row", flexWrap: "wrap" },
	chip: {
		flexDirection: "row",
		alignItems: "center",
		paddingHorizontal: 14,
		paddingVertical: 10,
		borderRadius: 20,
		marginRight: 10,
		marginBottom: 10,
	},
	chipText: { marginLeft: 6, fontSize: 13, fontWeight: "700" },
	discoveryCard: { width: 140, marginRight: 18 },
	discoveryImageWrapper: {
		width: 140,
		height: 200,
		borderRadius: 16,
		overflow: "hidden",
		backgroundColor: "#222",
		elevation: 8,
		shadowColor: "#000",
		shadowOffset: { width: 0, height: 4 },
		shadowOpacity: 0.3,
		shadowRadius: 6,
	},
	discoveryImage: { width: "100%", height: "100%", resizeMode: "cover" },
	discoveryRatingTag: {
		position: "absolute",
		top: 10,
		right: 10,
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
		fontWeight: "900",
		marginLeft: 3,
	},
	discoveryTitle: { fontSize: 14, fontWeight: "800", marginTop: 10 },
	discoverySub: {
		fontSize: 11,
		fontWeight: "600",
		color: "gray",
		marginTop: 2,
	},
	listContainer: { paddingHorizontal: 20, paddingBottom: 100 },
	columnWrapper: { justifyContent: "space-between", marginBottom: 16 },
	center: { flex: 0.8, justifyContent: "center", alignItems: "center" },
});
