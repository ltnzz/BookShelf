import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import HomeScreen from "../screens/home.screen";
import FavoriteScreen from "../screens/favorite.screen";
import AboutScreen from "../screens/about.screen";

const Tab = createBottomTabNavigator();

export const TabNavigator = () => {
    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                headerShown: false,

                tabBarIcon: ({ focused, color, size }) => {
                    let iconName;

                    if (route.name === 'Home') {
                        iconName = focused ? 'home' : 'home-outline' 
                    } else if (route.name === 'Favorite') {
                        iconName = focused ? 'heart' : 'heart-outline'
                    } else if (route.name === 'About') {
                        iconName = focused ? 'information-circle' : 'information-circle-outline'
                    }
                    
                    return <Ionicons name={iconName} size={size} color={color} />
                },
            })}
        >
            <Tab.Screen name="Home" component={HomeScreen}/>
            <Tab.Screen name="Favorite" component={FavoriteScreen}/>
            <Tab.Screen name="About" component={AboutScreen}/>
        </Tab.Navigator>
    )
}