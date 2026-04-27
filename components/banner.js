import {
    View,
    Image,
    Dimensions,
    FlatList,
    Text,
    StyleSheet,
    TouchableOpacity,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient"; // Import ini
import { useTheme } from "../hooks/useTheme";

const { width } = Dimensions.get("window");

export default function Banner({ data, navigation }) {
    const { colors } = useTheme();

    if (!data || data.length === 0) return null;

    return (
        <View style={styles.container}>
            <FlatList
                data={data.slice(0, 5)} // Ambil 5 teratas aja biar gak berat
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <TouchableOpacity 
                        activeOpacity={0.9}
                        onPress={() => navigation.navigate("Detail", { id: item.id })}
                        style={{ width, height: 450 }}
                    >
                        <Image
                            source={{
                                uri: item.image?.original || item.image?.medium,
                            }}
                            style={styles.image}
                        />
                        
                        {/* GRADIENT OVERLAY - Ini yang bikin interaktif & estetik */}
                        <LinearGradient
                            colors={["transparent", "rgba(0,0,0,0.4)", colors.background]}
                            style={styles.gradient}
                        >
                            <View style={styles.textContainer}>
                                <View style={styles.badge}>
                                    <Text style={styles.badgeText}>TRENDING</Text>
                                </View>
                                <Text style={styles.title} numberOfLines={2}>
                                    {item.name}
                                </Text>
                                <Text style={[styles.genres, { color: colors.text, opacity: 0.8 }]}>
                                    {item.genres?.join(" • ")}
                                </Text>
                            </View>
                        </LinearGradient>
                    </TouchableOpacity>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        height: 450,
        marginBottom: 10,
    },
    image: {
        width: "100%",
        height: "100%",
        resizeMode: "cover",
    },
    gradient: {
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 0,
        height: "70%", // Bikin gradasi agak tinggi
        justifyContent: "flex-end",
    },
    textContainer: {
        padding: 20,
        paddingBottom: 30,
    },
    badge: {
        backgroundColor: "#FF4D94", // Pakai pink primary lu
        alignSelf: "flex-start",
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 4,
        marginBottom: 10,
    },
    badgeText: {
        color: "#fff",
        fontSize: 10,
        fontWeight: "bold",
        letterSpacing: 1,
    },
    title: {
        color: "#fff", // Judul tetep putih biar kontras di atas gradasi
        fontSize: 32,
        fontWeight: "900",
        textShadowColor: "rgba(0, 0, 0, 0.75)",
        textShadowOffset: { width: -1, height: 1 },
        shadowRadius: 10,
    },
    genres: {
        fontSize: 14,
        marginTop: 5,
        fontWeight: "500",
    },
});