import React, { useState, useRef } from "react";
import { View, Text, StyleSheet, Dimensions, Animated } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useTheme } from "../hooks/useTheme";
import { TouchableOpacity } from "react-native-gesture-handler";

const { width } = Dimensions.get("window");
const BANNER_HEIGHT = 550;

export default function Banner({ data, navigation }) {
    const { colors } = useTheme();
    const [activeIndex, setActiveIndex] = useState(0);
    const scrollX = useRef(new Animated.Value(0)).current;

    if (!data || data.length === 0) return null;

    const bannerItems = data.slice(0, 5);

    const onViewableItemsChanged = useRef(({ viewableItems }) => {
        if (viewableItems.length > 0) {
            setActiveIndex(viewableItems[0].index);
        }
    }).current;

    const viewabilityConfig = useRef({
        itemVisiblePercentThreshold: 50,
    }).current;

    return (
        <View style={styles.container}>
            <Animated.FlatList
                data={bannerItems}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                keyExtractor={(item) => item.id.toString()}
                onScroll={Animated.event(
                    [{ nativeEvent: { contentOffset: { x: scrollX } } }],
                    { useNativeDriver: true }
                )}
                onViewableItemsChanged={onViewableItemsChanged}
                viewabilityConfig={viewabilityConfig}
                renderItem={({ item, index }) => {
                    const inputRange = [
                        (index - 1) * width,
                        index * width,
                        (index + 1) * width,
                    ];

                    const scale = scrollX.interpolate({
                        inputRange,
                        outputRange: [1, 1.1, 1],
                        extrapolate: "clamp",
                    });

                    return (
                        <TouchableOpacity
                            activeOpacity={0.9}
                            onPress={() =>
                                navigation.navigate("Detail", { id: item.id })
                            }
                            style={styles.card}
                        >
                            <Animated.Image
                                source={{
                                    uri:
                                        item.image?.original ||
                                        item.image?.medium,
                                }}
                                style={[
                                    styles.image,
                                    { transform: [{ scale }] },
                                ]}
                            />

                            <LinearGradient
                                colors={[
                                    "rgba(0,0,0,0.3)",
                                    "transparent",
                                    "rgba(0,0,0,0.8)",
                                    colors.background,
                                ]}
                                locations={[0, 0.4, 0.8, 1]}
                                style={styles.gradient}
                            >
                                <View style={styles.textContainer}>
                                    <View
                                        style={[
                                            styles.badge,
                                            { backgroundColor: colors.primary },
                                        ]}
                                    >
                                        <Text style={styles.badgeText}>
                                            TRENDING
                                        </Text>
                                    </View>
                                    <Text
                                        style={[
                                            styles.title,
                                            { color: "#FFF" },
                                        ]}
                                        numberOfLines={2}
                                    >
                                        {item.name}
                                    </Text>
                                    <Text
                                        style={[
                                            styles.genres,
                                            { color: "#DDD" },
                                        ]}
                                    >
                                        {item.genres?.slice(0, 3).join(" • ")}
                                    </Text>
                                </View>
                            </LinearGradient>
                        </TouchableOpacity>
                    );
                }}
            />

            <View style={styles.pagination}>
                {bannerItems.map((_, index) => (
                    <View
                        key={index}
                        style={[
                            styles.dot,
                            {
                                backgroundColor:
                                    index === activeIndex
                                        ? colors.primary
                                        : "rgba(255,255,255,0.3)",
                                width: index === activeIndex ? 18 : 6,
                            },
                        ]}
                    />
                ))}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        height: BANNER_HEIGHT,
        backgroundColor: "#000",
    },
    card: {
        width: width,
        height: BANNER_HEIGHT,
        overflow: "hidden",
    },
    image: {
        width: "100%",
        height: "100%",
    },
    gradient: {
        ...StyleSheet.absoluteFillObject,
        justifyContent: "flex-end",
    },
    textContainer: {
        paddingHorizontal: 20,
        paddingBottom: 60,
        alignItems: "center",
    },
    badge: {
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 4,
        marginBottom: 10,
    },
    badgeText: {
        color: "#fff",
        fontSize: 10,
        fontWeight: "900",
        letterSpacing: 1.2,
    },
    title: {
        fontSize: 32,
        fontWeight: "900",
        textAlign: "center",
        textShadowColor: "rgba(0, 0, 0, 0.5)",
        textShadowOffset: { width: 0, height: 2 },
        shadowRadius: 4,
    },
    genres: {
        fontSize: 13,
        marginTop: 6,
        fontWeight: "600",
        textAlign: "center",
    },
    pagination: {
        position: "absolute",
        bottom: 35,
        flexDirection: "row",
        alignSelf: "center",
    },
    dot: {
        height: 6,
        borderRadius: 3,
        marginHorizontal: 3,
    },
});
