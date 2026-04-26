import {
    View,
    Image,
    Dimensions,
    FlatList,
    Text,
    StyleSheet,
} from "react-native";

const { width } = Dimensions.get("window");

export default function Banner({ data }) {
    if (!data || data.length === 0) return null;

    return (
        <View style={{ height: 400, marginBottom: 20 }}>
            <FlatList
                data={data}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <View style={{ width, height: 400 }}>
                        <Image
                            source={{
                                uri:
                                    item.image?.original ||
                                    item.image?.medium ||
                                    "https://via.placeholder.com/400x600",
                            }}
                            style={{
                                width: "100%",
                                height: "100%",
                                resizeMode: "cover",
                            }}
                        />
                        <View style={styles.overlay}>
                            <Text style={styles.title} numberOfLines={2}>
                                {item.name}
                            </Text>
                            <Text style={styles.genres}>
                                {item.genres?.join(" • ")}
                            </Text>
                        </View>
                    </View>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    overlay: {
        position: "absolute",
        bottom: 0,
        width: "100%",
        padding: 20,
        paddingTop: 40,
        backgroundColor: "rgba(0,0,0,0.5)",
    },
    title: {
        color: "#fff",
        fontSize: 28,
        fontWeight: "bold",
        marginBottom: 5,
    },
    genres: {
        color: "#ddd",
        fontSize: 14,
    },
});

