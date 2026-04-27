import { NavigationContainer } from "@react-navigation/native";
import { GestureHandlerRootView } from "react-native-gesture-handler"; // Impor wajib
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { ThemeProvider } from "./context/theme.context";
import { TabNavigator } from "./navigation/tab.navigation";
import ThemeToggleButton from "./components/dark.mode.toggle";
import DetailScreen from "./screens/detail.screen";
import { Header } from "./components/header";
import { FavoriteProvider } from "./context/favorite.context";

const Stack = createNativeStackNavigator();

export default function App() {
    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <ThemeProvider>
                <FavoriteProvider>
                    <NavigationContainer>
                        <Stack.Navigator
                            screenOptions={{
                                // headerRight: () => <ThemeToggleButton />, 
                                header: (props) => <Header {...props} />,
                                headerTransparent: true,
                            }}
                        >
                            <Stack.Screen
                                name="Main"
                                component={TabNavigator}
                            />

                            <Stack.Screen
                                name="Detail"
                                component={DetailScreen}
                                options={{
                                    headerTitle: "Detail",
                                }}
                            />
                        </Stack.Navigator>
                    </NavigationContainer>
                </FavoriteProvider>
            </ThemeProvider>
        </GestureHandlerRootView>
    );
}
