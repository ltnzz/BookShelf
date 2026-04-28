import {
	NavigationContainer,
	getFocusedRouteNameFromRoute,
} from "@react-navigation/native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { ThemeProvider } from "./context/theme.context";
import { TabNavigator } from "./navigation/tab.navigation";
import ThemeToggleButton from "./components/dark.mode.toggle";
import DetailScreen from "./screens/detail.screen";
import { Header } from "./components/header";
import { FavoriteProvider } from "./context/favorite.context";
import { SearchProvider } from "./context/search.context";
import BrowseScreen from "./screens/browse.screen";
import AboutScreen from "./screens/about.screen";

const Stack = createNativeStackNavigator();

export default function App() {
	return (
		<GestureHandlerRootView style={{ flex: 1 }}>
			<ThemeProvider>
				<FavoriteProvider>
					<SearchProvider>
						<NavigationContainer>
							<Stack.Navigator
								screenOptions={{
									header: (props) => <Header {...props} />,
									headerTransparent: true,
									animation: "slide_from_right",
									animationDuration: 300,
								}}
							>
								<Stack.Screen
									name="Main"
									component={TabNavigator}
									options={({ route }) => {
										const routeName =
											getFocusedRouteNameFromRoute(
												route
											) ?? "Browse";

										return {
											headerTitle:
												routeName === "Browse" ||
												routeName === "Home"
													? "MOVIEDEX"
													: routeName,
										};
									}}
								/>

								<Stack.Screen
									name="Detail"
									component={DetailScreen}
									options={{
										headerTitle: "Detail",
									}}
								/>

								<Stack.Screen
									name="Browse"
									component={BrowseScreen}
									options={{
										headerTitle: "Browse",
									}}
								/>

								<Stack.Screen
									name="About"
									component={AboutScreen}
									options={{
										headerTitle: "About",
									}}
								/>
							</Stack.Navigator>
						</NavigationContainer>
					</SearchProvider>
				</FavoriteProvider>
			</ThemeProvider>
		</GestureHandlerRootView>
	);
}
