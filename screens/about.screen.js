import React from "react";
import {
	View,
	Text,
	StyleSheet,
	Image,
	ScrollView,
	TouchableOpacity,
	Linking,
	StatusBar,
} from "react-native";
import { Feather, MaterialCommunityIcons } from "@expo/vector-icons";
import { useTheme } from "../hooks/useTheme";

export default function AboutScreen() {
	const { colors, isDarkMode } = useTheme();

	const openLink = (url) => {
		Linking.openURL(url).catch((err) => console.error("Error:", err));
	};

	return (
		<View
			style={[styles.container, { backgroundColor: colors.background }]}
		>
			<StatusBar barStyle="light-content" />

			<View style={[styles.header, { backgroundColor: colors.primary }]}>
				<View style={styles.headerContent}>
					<View style={styles.avatarWrapper}>
						<Image
							source={require("../assets/foto2.jpeg")}
							style={styles.avatar}
						/>
						<View
							style={[
								styles.statusDot,
								{ backgroundColor: "#4ADE80" },
							]}
						/>
					</View>
					<Text style={styles.userName}>Latanza Akbar Fadilah</Text>
					<Text style={styles.userTag}>
						NIM: 2410501004 • Kelas: B
					</Text>
				</View>
			</View>

			<ScrollView
				showsVerticalScrollIndicator={false}
				contentContainerStyle={styles.scrollContent}
			>
				<View
					style={[
						styles.card,
						{ backgroundColor: isDarkMode ? "#1A1A1A" : "#FFF" },
					]}
				>
					<View style={styles.cardHeader}>
						<MaterialCommunityIcons
							name="movie-open-play"
							size={24}
							color={colors.primary}
						/>
						<Text
							style={[styles.cardTitle, { color: colors.text }]}
						>
							Theme: MovieDex
						</Text>
					</View>
					<Text style={[styles.cardText, { color: colors.text }]}>
						A modern movie catalog app designed to provide a smooth
						and aesthetic browsing experience for exploring movies
						and TV series.
					</Text>
				</View>

				<View
					style={[
						styles.card,
						{ backgroundColor: isDarkMode ? "#1A1A1A" : "#FFF" },
					]}
				>
					<View style={styles.cardHeader}>
						<Feather
							name="database"
							size={22}
							color={colors.primary}
						/>
						<Text
							style={[styles.cardTitle, { color: colors.text }]}
						>
							Credit API
						</Text>
					</View>
					<Text style={[styles.cardText, { color: colors.text }]}>
						The movie and TV series data in this app is fully
						powered by:
					</Text>
					<TouchableOpacity
						style={[
							styles.apiBadge,
							{ backgroundColor: colors.primary + "15" },
						]}
						onPress={() => openLink("https://www.tvmaze.com/api")}
					>
						<Text
							style={[styles.apiLink, { color: colors.primary }]}
						>
							TVMaze API
						</Text>
						<Feather
							name="external-link"
							size={14}
							color={colors.primary}
						/>
					</TouchableOpacity>
				</View>

				<View style={styles.socialContainer}>
					<TouchableOpacity
						style={styles.socialButton}
						onPress={() => openLink("https://github.com/ltnzz/uts-mobile-lanjut-2410501004-LatanzaAkbarFadilah")}
					>
						<Feather name="github" size={20} color={colors.text} />
					</TouchableOpacity>
					<TouchableOpacity
						style={styles.socialButton}
						onPress={() =>
							openLink("https://www.linkedin.com/in/latanza-akbar-fadilah-09a857266/")
						}
					>
						<Feather
							name="linkedin"
							size={20}
							color={colors.text}
						/>
					</TouchableOpacity>
				</View>
			</ScrollView>
		</View>
	);
}

const styles = StyleSheet.create({
	container: { flex: 1 },
	header: {
		height: 290,
		borderBottomLeftRadius: 40,
		borderBottomRightRadius: 40,
		justifyContent: "center",
		alignItems: "center",
		paddingTop: 30,
	},
	headerContent: { alignItems: "center" },
	avatarWrapper: { position: "relative", marginBottom: 12, marginTop: 35 },
	avatar: {
		width: 100,
		height: 100,
		borderRadius: 50,
		borderWidth: 3,
		borderColor: "rgba(255,255,255,0.4)",
	},
	statusDot: {
		position: "absolute",
		bottom: 5,
		right: 5,
		width: 16,
		height: 16,
		borderRadius: 8,
		borderWidth: 2,
		borderColor: "#FFF",
	},
	userName: { color: "#FFF", fontSize: 20, fontWeight: "900" },
	userTag: {
		color: "rgba(255,255,255,0.8)",
		fontSize: 13,
		fontWeight: "600",
		marginTop: 4,
	},
	scrollContent: { padding: 20, paddingBottom: 40 },
	card: {
		padding: 20,
		borderRadius: 20,
		marginBottom: 20,
		elevation: 2,
		shadowColor: "#000",
		shadowOffset: { width: 0, height: 2 },
		shadowOpacity: 0.1,
		shadowRadius: 8,
	},
	cardHeader: {
		flexDirection: "row",
		alignItems: "center",
		marginBottom: 10,
		gap: 10,
	},
	cardTitle: { fontSize: 16, fontWeight: "800" },
	cardText: { fontSize: 14, lineHeight: 22, opacity: 0.7 },
	apiBadge: {
		flexDirection: "row",
		alignItems: "center",
		alignSelf: "flex-start",
		paddingHorizontal: 12,
		paddingVertical: 6,
		borderRadius: 8,
		marginTop: 12,
		gap: 6,
	},
	apiLink: { fontWeight: "700", fontSize: 13 },
	socialContainer: {
		flexDirection: "row",
		justifyContent: "center",
		gap: 20,
		marginTop: 10,
	},
	socialButton: {
		width: 45,
		height: 45,
		borderRadius: 22.5,
		borderWidth: 1,
		borderColor: "rgba(128,128,128,0.3)",
		justifyContent: "center",
		alignItems: "center",
	},
});
