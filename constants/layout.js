import { Dimensions } from "react-native";

const { width, height } = Dimensions.get("window");

export const LAYOUT = {
	windowWidth: width,
	windowHeight: height,
	padding: 20,
	gap: 16,
	cardWidth2Column: (width - 20 * 2 - 16) / 2,
	cardWidth3Column: (width - 15 * 2 - 10 * 2) / 3,
	bannerHeight: 550,
};
