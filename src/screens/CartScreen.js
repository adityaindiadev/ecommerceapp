import React from 'react';
import { SafeAreaView, FlatList, Text, TouchableOpacity, Image, View } from 'react-native';
import Header from '../components/Header';
import { productsData } from '../constants/products';
import { useApp } from '../context/AppContext';
import styles from '../styles/styles';
import Button from '../components/Button';


const CartScreen = ({ navigation }) => {
    const { cart, setCart } = useApp();

    const increaseQty = (id) => {
        setCart(cart.map((c) => (c.id === id ? { ...c, qty: c.qty + 1 } : c)));
    };

    const decreaseQty = (id) => {
        setCart(
            cart
                .map((c) => (c.id === id ? { ...c, qty: c.qty - 1 } : c))
                .filter((c) => c.qty > 0)
        );
    };

    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    return (
        <SafeAreaView style={styles.container}>
            <Header title="Cart" navigation={navigation} />
            {cart.length === 0 ? (
                <Text style={styles.emptyText}>Cart is empty</Text>
            ) : (
                <>
                    <FlatList
                        data={cart}
                        keyExtractor={(item) => item.id}
                        renderItem={({ item }) => (
                            <View style={styles.card}>
                                <Image source={{ uri: item.image }} style={styles.image} />
                                <Text style={styles.name}>{item.name}</Text>
                                <Text style={styles.price}>₹{item.price}</Text>
                                <View style={styles.qtyContainer}>
                                    <TouchableOpacity
                                        style={styles.qtyBtn}
                                        onPress={() => decreaseQty(item.id)}
                                    >
                                        <Text style={styles.qtyText}>-</Text>
                                    </TouchableOpacity>
                                    <Text style={styles.qtyCount}>{item.qty}</Text>
                                    <TouchableOpacity
                                        style={styles.qtyBtn}
                                        onPress={() => increaseQty(item.id)}
                                    >
                                        <Text style={styles.qtyText}>+</Text>
                                    </TouchableOpacity>
                                </View>
                            </View>
                        )}
                    />
                    <View style={styles.summary}>
                        <Text style={styles.summaryText}>Total: ₹{subtotal}</Text>
                        <Button title="Checkout" onPress={() => navigation.navigate("CartReview")} />
                    </View>
                </>
            )}
        </SafeAreaView>
    );
};

export default CartScreen;