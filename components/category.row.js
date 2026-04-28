import {
	View,
	Text,
	FlatList,
	StyleSheet,
	TouchableOpacity,
} from "react-native";
import { useState, useEffect } from "react";
import ShowCard from "./show.card";
import { useTheme } from "../hooks/useTheme";
import { Feather } from "@expo/vector-icons"; 

export default function CategoryRow({
	title,
	data,
	navigation,
	isGenre = true,
}) {
	const { colors } = useTheme();
	const [infiniteData, setInfiniteData] = useState([]);

	useEffect(() => {
		if (data && data.length > 0) {
			setInfiniteData(data);
		}
	}, [data]);

	if (!data || data.length === 0) return null;

	const handleEndReached = () => {
		setInfiniteData((prevData) => [...prevData, ...data]);
	};

	return (
		<View style={styles.container}>
			{/* Header Row Lebih Rapi */}
			<View style={styles.headerRow}>
				<View style={styles.titleWrapper}>
					<View
						style={[
							styles.indicator,
							{ backgroundColor: colors.primary },
						]}
					/>
					<Text style={[styles.title, { color: colors.text }]}>
						{title}
					</Text>
				</View>

				{isGenre && (
					<TouchableOpacity
						activeOpacity={0.6}
						style={styles.seeAllContainer}
						onPress={() =>
							navigation.navigate("Browse", { genre: title })
						}
					>
						<Text
							style={[styles.seeAll, { color: colors.primary }]}
						>
							See All
						</Text>
						<Feather
							name="chevron-right"
							size={14}
							color={colors.primary}
						/>
					</TouchableOpacity>
				)}
			</View>

			<FlatList
				horizontal
				data={infiniteData}
				keyExtractor={(item, index) => `${item.id}-${index}`}
				showsHorizontalScrollIndicator={false}
				contentContainerStyle={styles.listContent}
				onEndReached={handleEndReached}
				onEndReachedThreshold={0.5}
				snapToInterval={138} 
				decelerationRate="fast"
				renderItem={({ item }) => (
					<View style={styles.cardWrapper}>
						<ShowCard
							item={item}
							onPress={() =>
								navigation.push("Detail", { id: item.id })
							}
						/>
					</View>
				)}
			/>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		marginBottom: 25,
	},
	headerRow: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		paddingHorizontal: 16,
		marginBottom: 15,
	},
	titleWrapper: {
		flexDirection: "row",
		alignItems: "center",
	},
	indicator: {
		width: 4,
		height: 18,
		borderRadius: 2,
		marginRight: 8,
	},
	title: {
		fontSize: 18,
		fontWeight: "900",
		letterSpacing: 0.5,
		textTransform: "capitalize",
	},
	seeAllContainer: {
		flexDirection: "row",
		alignItems: "center",
		gap: 2,
	},
	seeAll: {
		fontSize: 13,
		fontWeight: "700",
	},
	listContent: {
		paddingHorizontal: 12,
	},
	cardWrapper: {
		width: 130,
		marginHorizontal: 4,
	},
});
