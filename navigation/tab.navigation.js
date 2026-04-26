import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import { useTheme } from "../hooks/useTheme";
import HomeScreen from "../screens/home.screen";
import BrowseScreen from "../screens/browse.screen";
import FavoriteScreen from "../screens/favorite.screen";
import AboutScreen from "../screens/about.screen";

const Tab = createBottomTabNavigator();

export const TabNavigator = () => {
    const { colors } = useContext(ThemeContext);

    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                headerShown: false,

                tabBarActiveTintColor: colors.tabActive,
                tabBarInactiveTintColor: colors.tabInactive,

                tabBarStyle: {
                    position: "absolute",
                    bottom: 20,
                    alignSelf: "center",
                    marginHorizontal: 20,
                    height: 60,
                    borderRadius: 30,
                    backgroundColor: "transparent",
                    borderTopWidth: 0,
                    elevation: 0,
                    shadowColor: "#000",
                    shadowOpacity: 0.15,
                    shadowRadius: 10,
                    shadowOffset: { width: 0, height: 5 },
                    left: 0,
                    right: 0,
                },

                tabBarItemStyle: {
                    paddingVertical: 5,
                },

                tabBarLabelStyle: {
                    fontSize: 11,
                },

                tabBarBackground: () => (
                    <BlurView
                        intensity={40}
                        tint="dark"
                        style={{
                            flex: 1,
                            borderRadius: 30,
                            overflow: "hidden",
                        }}
                    />
                ),

                tabBarIcon: ({ focused, color, size }) => {
                    let iconName;

                    if (route.name === "Home") {
                        iconName = focused ? "home" : "home-outline";
                    } else if (route.name === "Browse") {
                        iconName = focused ? "search" : "search-outline";
                    } else if (route.name === "Favorite") {
                        iconName = focused ? "heart" : "heart-outline";
                    } else if (route.name === "About") {
                        iconName = focused
                            ? "information-circle"
                            : "information-circle-outline";
                    }

                    return (
                        <Ionicons name={iconName} size={size} color={color} />
                    );
                },
            })}
        >
            <Tab.Screen name="Home" component={HomeScreen} />
            <Tab.Screen name="Browse" component={BrowseScreen} />
            <Tab.Screen name="Favorite" component={FavoriteScreen} />
            <Tab.Screen name="About" component={AboutScreen} />
        </Tab.Navigator>
    );
};
