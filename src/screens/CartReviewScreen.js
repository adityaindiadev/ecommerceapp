import React from 'react';
import { SafeAreaView, FlatList, Text, TouchableOpacity, Image, View } from 'react-native';
import Header from '../components/Header';
import { productsData } from '../constants/products';
import { useApp } from '../context/AppContext';
import styles from '../styles/styles';
import Button from '../components/Button';


const CartReviewScreen = ({ navigation }) => {
    const { cart } = useApp();
    const grandTotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    return (
        <SafeAreaView style={styles.container}>
            <Header title="Cart Review" navigation={navigation} />
            <FlatList
                data={cart}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <View style={styles.card}>
                        <Text style={styles.name}>
                            {item.name} x {item.qty}
                        </Text>
                        <Text style={styles.price}>₹{item.price * item.qty}</Text>
                    </View>
                )}
            />
            <View style={styles.summary}>
                <Text style={styles.summaryText}>Grand Total: ₹{grandTotal}</Text>
                <Text style={styles.summaryText}>Payment: Cash on Delivery</Text>
                <Button title="Place Order" onPress={() => navigation.navigate("Confirmation")} />
            </View>
        </SafeAreaView>
    );
};

export default CartReviewScreen;
