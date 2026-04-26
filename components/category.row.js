import { View, Text, FlatList } from "react-native";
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
        setInfiniteData((prevData) => [...prevData, ...data]);
    };

    return (
        <View style={{ marginBottom: 25 }}>
            <Text
                style={{
                    fontSize: 18,
                    fontWeight: "bold",
                    color: colors.text,
                    paddingHorizontal: 15,
                    marginBottom: 12,
                }}
            >
                {title}
            </Text>
            <FlatList
                horizontal
                data={infiniteData}
                keyExtractor={(item, index) => `${item.id}-${index}`}
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ paddingHorizontal: 15 }}
                onEndReached={handleEndReached}
                onEndReachedThreshold={0.2}
                renderItem={({ item }) => (
                    <View style={{ width: 120, marginRight: 15 }}>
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
