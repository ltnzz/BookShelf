import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../hooks/useTheme';
import ThemeToggleButton from './dark.mode.toggle';
import { Feather } from '@expo/vector-icons';

export const Header = ({ navigation, options, back }) => {
    const { colors, isDarkMode } = useTheme();
    const insets = useSafeAreaInsets();
    const title = options.headerTitle !== undefined ? options.headerTitle : options.title;

    const iconBgColor = isDarkMode ? 'rgba(0,0,0,0.5)' : 'rgba(255,255,255,0.7)';

    return (
        <View style={[
            styles.headerContainer, 
            { paddingTop: insets.top + 10 }
        ]}>
            {/* Bagian Kiri: Back Button (opsional) & Profile */}
            <View style={styles.leftWrapper}>
                {back && (
                    <TouchableOpacity 
                        onPress={() => navigation.goBack()} 
                        style={[styles.iconButton, { backgroundColor: iconBgColor, marginLeft: -6 }]}
                    >
                        <Feather name="chevron-left" size={24} color={colors.text} />
                    </TouchableOpacity>
                )}
                
                {/* Profile Icon sekarang di kiri */}
                <TouchableOpacity 
                    style={[
                        styles.iconButton, 
                        { backgroundColor: iconBgColor, marginLeft: back ? 0 : -6 } // Adjust margin kalau ga ada back button
                    ]}
                    onPress={() => console.log("Ke Halaman Profile")} 
                >
                    <Feather name="user" size={23} color={colors.text} />
                </TouchableOpacity>
            </View>

            {/* Bagian Tengah: Title */}
            {/* <Text style={[styles.title, { color: colors.text }]}>
                {title}
            </Text> */}

            {/* Bagian Kanan: Theme Toggle */}
            <View style={[styles.sideContainer, styles.rightAlign]}>
                <View style={[styles.iconButton, { backgroundColor: iconBgColor, padding: 0 }]}>
                    <ThemeToggleButton />
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    headerContainer: {
        paddingBottom: 15,
        paddingHorizontal: 30,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'absolute', 
        top: 5,
        left: 0,
        right: 0,
        zIndex: 100,
    },
    sideContainer: { 
        flex: 1, 
        alignItems: 'flex-start' 
    },
    leftWrapper: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12, // Jarak antara back button dan profile
    },
    rightAlign: { 
        alignItems: 'flex-end' 
    },
    iconButton: {
        padding: 6,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        flex: 2,
        textAlign: 'center',
        fontSize: 18,
        fontWeight: '700',
        textShadowColor: 'rgba(0, 0, 0, 0.3)',
        textShadowOffset: { width: 0, height: 1 },
        textShadowRadius: 3,
    },
});