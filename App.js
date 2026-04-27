import { NavigationContainer } from "@react-navigation/native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { ThemeProvider } from "./context/theme.context";
import { TabNavigator } from "./navigation/tab.navigation";
import ThemeToggleButton from "./components/dark.mode.toggle";
import HomeScreen from "./screens/home.screen";
import DetailScreen from "./screens/detail.screen";
import { Header } from "./components/header";
import { FavoriteProvider } from "./context/favorite.context";

const Stack = createNativeStackNavigator();

export default function App() {
    return (
        <ThemeProvider>
            <FavoriteProvider>
                <NavigationContainer>
                    <Stack.Navigator
                        screenOptions={{
                            headerRight: () => <ThemeToggleButton />,
                            header: (props) => <Header {...props} />,
                            headerTransparent: true,
                        }}
                    >
                        <Stack.Screen
                            name="Main"
                            component={TabNavigator}
                            // options={{ headerTitle: "Moviedex" }}
                        />

                        <Stack.Screen
                            name="Detail"
                            component={DetailScreen}
                            options={{
                                headerTitle: "Detail",
                                headerBackTitle: "Kembali",
                            }}
                        />
                    </Stack.Navigator>
                </NavigationContainer>
            </FavoriteProvider>
        </ThemeProvider>
    );
}
