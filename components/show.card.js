import { TouchableOpacity, Image, StyleSheet, View, Text } from "react-native";
import { useTheme } from "../hooks/useTheme";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

export default function ShowCard({ item, onPress }) {
	const { colors, isDarkMode } = useTheme();

	return (
		<TouchableOpacity
			style={[
				styles.card,
				{
					backgroundColor: colors.card,
					borderColor: isDarkMode
						? "rgba(255,255,255,0.05)"
						: "rgba(0,0,0,0.05)",
					borderWidth: 1,
				},
			]}
			onPress={onPress}
			activeOpacity={0.8}
		>
			<View style={styles.imageContainer}>
				<Image
					source={{
						uri:
							item.image?.medium ||
							"https://via.placeholder.com/210x295?text=No+Image",
					}}
					style={styles.image}
				/>

				{item.rating?.average && (
					<View style={styles.ratingTag}>
						<Ionicons name="star" size={10} color="#F5C518" />
						<Text style={styles.ratingText}>
							{item.rating.average}
						</Text>
					</View>
				)}

				<LinearGradient
					colors={["transparent", "rgba(0,0,0,0.7)"]}
					style={styles.gradient}
				/>

				<Text style={styles.innerTitle} numberOfLines={1}>
					{item.name}
				</Text>
			</View>
		</TouchableOpacity>
	);
}

const styles = StyleSheet.create({
	card: {
		width: "100%",
		borderRadius: 16,
		overflow: "hidden",
		elevation: 5,
		shadowColor: "#000",
		shadowOffset: { width: 0, height: 4 },
		shadowOpacity: 0.2,
		shadowRadius: 5,
		marginBottom: 10,
	},
	imageContainer: {
		width: "100%",
		aspectRatio: 2 / 3,
		position: "relative",
	},
	image: {
		width: "100%",
		height: "100%",
		resizeMode: "cover",
	},
	ratingTag: {
		position: "absolute",
		top: 8,
		right: 8,
		backgroundColor: "rgba(0,0,0,0.7)",
		flexDirection: "row",
		alignItems: "center",
		paddingHorizontal: 6,
		paddingVertical: 3,
		borderRadius: 8,
		gap: 3,
	},
	ratingText: {
		color: "#FFF",
		fontSize: 10,
		fontWeight: "900",
	},
	gradient: {
		position: "absolute",
		bottom: 0,
		left: 0,
		right: 0,
		height: "40%",
	},
	innerTitle: {
		position: "absolute",
		bottom: 8,
		left: 8,
		right: 8,
		color: "#FFF",
		fontSize: 12,
		fontWeight: "800",
		textShadowColor: "rgba(0, 0, 0, 0.75)",
		textShadowOffset: { width: -1, height: 1 },
		textShadowRadius: 10,
	},
});
