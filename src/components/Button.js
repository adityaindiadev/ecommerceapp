import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import { StyleSheet } from 'react-native';

const Button = ({ title = 'Button', onPress = () => { } }) => (
    <TouchableOpacity style={styles.checkoutBtn} onPress={onPress}>
        <Text style={styles.checkoutText}>{title}</Text>
    </TouchableOpacity>
);

const styles = StyleSheet.create({
    checkoutBtn: {
        backgroundColor: "#6200ee",
        padding: 12,
        borderRadius: 8,
        marginTop: 15,
        alignItems: "center",
    },
    checkoutText: { color: "#fff", fontSize: 16, fontWeight: "600" },
})

export default Button;
