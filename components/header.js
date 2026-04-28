import React from "react";
import {
	View,
	Text,
	TouchableOpacity,
	StyleSheet,
	Platform,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTheme } from "../hooks/useTheme";
import ThemeToggleButton from "./dark.mode.toggle";
import { Feather } from "@expo/vector-icons";

export const Header = ({ navigation, options, back }) => {
	const { colors, isDarkMode } = useTheme();
	const insets = useSafeAreaInsets();

	const title = options.headerTitle ?? options.title ?? "";

	const iconBgColor = isDarkMode
		? "rgba(15, 9, 11, 0.8)"    
		: "rgba(255, 255, 255, 0.9)";

	return (
		<View
			style={[
				styles.headerContainer,
				{
					paddingTop: insets.top + 10,
				},
			]}
		>
			<View style={styles.sideWrapper}>
				<View style={styles.leftActions}>
					{back && (
						<TouchableOpacity
							onPress={() => navigation.goBack()}
							style={[
								styles.iconButton,
								{ backgroundColor: iconBgColor },
							]}
						>
							<Feather
								name="chevron-left"
								size={24}
								color={colors.text}
							/>
						</TouchableOpacity>
					)}

					<TouchableOpacity
						style={[
							styles.iconButton,
							{ backgroundColor: iconBgColor },
						]}
					>
						<Feather name="user" size={20} color={colors.text} />
					</TouchableOpacity>
				</View>
			</View>

			<View style={styles.centerWrapper}>
				<View
					style={[
						styles.titleContainer,
						{
							backgroundColor: isDarkMode
								? "transparent"
								: "rgba(255, 255, 255, 0.4)",
						},
					]}
				>
					<Text
						numberOfLines={1}
						ellipsizeMode="tail"
						style={[
							styles.headerTitleText,
							{
								color: colors.text,
								textShadowColor: isDarkMode
									? "rgba(0,0,0,0.5)"
									: colors.primary + "40",
								textShadowRadius: isDarkMode ? 4 : 8,
							},
						]}
					>
						{title}
					</Text>
				</View>
			</View>

			<View style={[styles.sideWrapper, styles.rightAlign]}>
				<View
					style={[
						styles.iconButton,
						{ backgroundColor: iconBgColor, padding: 0 },
					]}
				>
					<ThemeToggleButton />
				</View>
			</View>
		</View>
	);
};

const styles = StyleSheet.create({
	headerContainer: {
		flexDirection: "row",
		alignItems: "center",
		justifyContent: "space-between",
		position: "absolute",
		top: 0,
		left: 0,
		right: 0,
		zIndex: 100,
		paddingHorizontal: 15,
		paddingBottom: 15,
	},
	sideWrapper: {
		width: 90,
	},
	leftActions: {
		flexDirection: "row",
		alignItems: "center",
		gap: 8,
	},
	centerWrapper: {
		flex: 1, 
		alignItems: "center",
		justifyContent: "center",
		paddingHorizontal: 5,
	},
	titleContainer: {
		paddingHorizontal: 12,
		paddingVertical: 6,
		borderRadius: 20,
		maxWidth: "100%",
	},
	headerTitleText: {
		fontSize: 15,
		fontWeight: "900",
		textTransform: "uppercase",
		letterSpacing: 1.2,
		textAlign: "center",
		textShadowOffset: { width: 0, height: 1 },
	},
	rightAlign: {
		alignItems: "flex-end",
	},
	iconButton: {
		width: 38,
		height: 38,
		borderRadius: 19,
		justifyContent: "center",
		alignItems: "center",
		borderWidth: 1,
		borderColor: "rgba(128,128,128,0.2)",
		elevation: 3,
		shadowColor: "#000",
		shadowOffset: { width: 0, height: 2 },
		shadowOpacity: 0.2,
		shadowRadius: 3,
	},
});
