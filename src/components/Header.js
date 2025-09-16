import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import { useApp } from '../context/AppContext';
import { StyleSheet } from 'react-native';

// import styles from '../styles/styles';

const Header = ({ title = '', navigation, showSearchIcon = true }) => {
    const { cart } = useApp();
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    const isFocused = useIsFocused();
    const canGoBack = isFocused && navigation.canGoBack();

    return (
        <View style={styles.header}>
            <View style={styles.headerLeft}>
                {canGoBack ? (
                    <TouchableOpacity style={{ right: 10 }} onPress={() => navigation.goBack()}>
                        <Text style={styles.backButton}>{"🔙"}</Text>
                    </TouchableOpacity>
                ) : (
                    <View style={{ width: 30 }} />
                )}
                <Text style={styles.headerTitle}>{title}</Text>
            </View>
            <View style={styles.headerRight}>
                {showSearchIcon && (
                    <TouchableOpacity style={styles.headerIcon} onPress={() => navigation.navigate("Search")}>
                        <Text style={styles.headerText}>🔍</Text>
                    </TouchableOpacity>
                )}
                <TouchableOpacity style={styles.headerIcon} onPress={() => navigation.navigate("Cart")}>
                    <Text style={styles.headerText}>🛒</Text>
                    {totalCount > 0 && (
                        <View style={styles.badge}>
                            <Text style={styles.badgeText}>{totalCount}</Text>
                        </View>
                    )}
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        padding: 15,
        backgroundColor: "#38bfc1ff",
        alignItems: "center",
    },
    headerTitle: { fontSize: 18, color: "#fff", fontWeight: "bold" },
    headerRight: { flexDirection: "row" },
    headerLeft: { flexDirection: "row" },
    backButton: { fontSize: 20, color: "#fff" },
    headerIcon: { marginLeft: 20 },
    headerText: { fontSize: 20, color: "#fff" },
    badge: {
        position: "absolute",
        right: -8,
        top: -5,
        backgroundColor: "red",
        borderRadius: 8,
        paddingHorizontal: 5,
    },
    badgeText: { color: "#fff", fontSize: 12, fontWeight: "bold" },

})

export default Header;
