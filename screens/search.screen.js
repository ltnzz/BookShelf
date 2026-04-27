import React, { useState } from "react";
import {
    View,
    Text,
    TextInput,
    FlatList,
    StyleSheet,
    ActivityIndicator,
    Keyboard,
} from "react-native";
import { searchShows } from "../services/movie.service";
import { useTheme } from "../hooks/useTheme";
import ShowCard from "../components/show.card";
import { Feather } from "@expo/vector-icons";

export default function SearchScreen({ navigation }) {
    const [query, setQuery] = useState("");
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSearch = async () => {
        // VALIDASI MINIMAL 3 KARAKTER (Requirement C.1.4)
        if (query.trim().length < 3) {
            setError("Masukkan minimal 3 karakter untuk mencari.");
            setResults([]);
            return;
        }

        setError("");
        setLoading(true);
        Keyboard.dismiss(); // Tutup keyboard pas mulai cari

        try {
            const data = await searchShows(query);
            // Transform data karena API TVMaze search balikin { score, show }
            const transformedData = data.map((item) => item.show);
            setResults(transformedData);

            if (transformedData.length === 0) {
                setError(`Film "${query}" tidak ditemukan.`);
            }
        } catch (err) {
            console.error(err);
            setError("Gagal mengambil data dari server.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <View
            style={[styles.container, { backgroundColor: colors.background }]}
        >
            {/* SEARCH BAR SECTION */}
            <View style={styles.searchContainer}>
                <View
                    style={[
                        styles.inputWrapper,
                        { backgroundColor: colors.card || "#F2F2F7" },
                    ]}
                >
                    <Feather
                        name="search"
                        size={20}
                        color="gray"
                        style={{ marginLeft: 10 }}
                    />
                    <TextInput
                        style={[styles.input, { color: colors.text }]}
                        placeholder="Cari film atau serial..."
                        placeholderTextColor="gray"
                        value={query}
                        onChangeText={(text) => {
                            setQuery(text);
                            if (text.length >= 3) setError(""); // Hilangkan error pas ngetik
                        }}
                        onSubmitEditing={handleSearch}
                        returnKeyType="search"
                    />
                </View>
            </View>

            {/* STATUS MESSAGES */}
            {error ? (
                <View style={styles.center}>
                    <Text style={{ color: colors.text, opacity: 0.6 }}>
                        {error}
                    </Text>
                </View>
            ) : null}

            {loading ? (
                <View style={styles.center}>
                    <ActivityIndicator size="large" color={colors.primary} />
                </View>
            ) : (
                <FlatList
                    data={results}
                    keyExtractor={(item) => item.id.toString()}
                    numColumns={2}
                    contentContainerStyle={styles.listContainer}
                    renderItem={({ item }) => (
                        <View style={{ flex: 1, margin: 8 }}>
                            <ShowCard
                                item={item}
                                onPress={() =>
                                    navigation.navigate("Detail", {
                                        id: item.id,
                                    })
                                }
                            />
                        </View>
                    )}
                    // PESAN KALO KOSONG
                    ListEmptyComponent={
                        !loading && !error && query === "" ? (
                            <View style={styles.center}>
                                <Feather
                                    name="film"
                                    size={50}
                                    color="gray"
                                    style={{ opacity: 0.3 }}
                                />
                                <Text style={{ color: "gray", marginTop: 10 }}>
                                    Cari film favoritmu di sini
                                </Text>
                            </View>
                        ) : null
                    }
                />
            )}
        </View>
    );
}

// Gunakan colors dari hook atau definisikan warna default jika hook belum lengkap
const colors = {
    background: "#ffffff",
    text: "#000000",
    primary: "#007AFF",
    card: "#F2F2F7",
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    searchContainer: {
        paddingTop: 110, // Biar gak nabrak header transparan
        paddingHorizontal: 16,
        paddingBottom: 10,
    },
    inputWrapper: {
        flexDirection: "row",
        alignItems: "center",
        borderRadius: 12,
        height: 50,
    },
    input: {
        flex: 1,
        paddingHorizontal: 12,
        fontSize: 16,
    },
    listContainer: {
        paddingHorizontal: 8,
        paddingBottom: 20,
    },
    center: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 20,
    },
});
