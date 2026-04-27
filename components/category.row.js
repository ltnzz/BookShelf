import { View, Text, FlatList, StyleSheet } from "react-native";
import { useState, useEffect } from "react";
import ShowCard from "./show.card";
import { useTheme } from "../hooks/useTheme";

export default function CategoryRow({ title, data, navigation }) {
    const { colors } = useTheme();
    const [infiniteData, setInfiniteData] = useState([]);

    useEffect(() => {
        if (data && data.length > 0) {
            setInfiniteData(data);
        }
    }, [data]);

    if (!data || data.length === 0) return null;

    const handleEndReached = () => {
        // Infinite scroll logic biar kerasa katalognya banyak
        setInfiniteData((prevData) => [...prevData, ...data]);
    };

    return (
        <View style={styles.container}>
            <Text style={[styles.title, { color: colors.text }]}>{title}</Text>

            <FlatList
                horizontal
                data={infiniteData}
                keyExtractor={(item, index) => `${item.id}-${index}`}
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.listContent}
                onEndReached={handleEndReached}
                onEndReachedThreshold={0.5} 
                snapToAlignment="start"
                decelerationRate="fast"
                renderItem={({ item }) => (
                    <View style={styles.cardWrapper}>
                        <ShowCard
                            item={item}
                            onPress={() =>
                                navigation.push("Detail", { id: item.id })
                            }
                        />
                    </View>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginBottom: 20,
        paddingVertical: 10,
    },
    title: {
        fontSize: 20,
        fontWeight: "900",
        paddingHorizontal: 16,
        marginBottom: 12,
        letterSpacing: 0.3,
        textTransform: "capitalize",
    },
    listContent: {
        paddingHorizontal: 12, 
    },
    cardWrapper: {
        width: 130,
        marginHorizontal: 4,
    },
});
