import React from 'react';
import { SafeAreaView, FlatList, Text, TouchableOpacity, Image, View } from 'react-native';
import Header from '../components/Header';
import { productsData } from '../constants/products';
import { useApp } from '../context/AppContext';
import styles from '../styles/styles';
import Button from '../components/Button';

const ProductDetailScreen = ({ route, navigation }) => {
    const { item } = route.params;
    const { cart, setCart } = useApp();

    const productInCart = cart.find((c) => c.id === item.id);

    const increaseQty = () => {
        if (productInCart) {
            setCart(
                cart.map((c) => (c.id === item.id ? { ...c, qty: c.qty + 1 } : c))
            );
        } else {
            setCart([...cart, { ...item, qty: 1 }]);
        }
    };

    const decreaseQty = () => {
        if (productInCart) {
            setCart(
                cart
                    .map((c) => (c.id === item.id ? { ...c, qty: c.qty - 1 } : c))
                    .filter((c) => c.qty > 0)
            );
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <Header title="Product Detail" navigation={navigation} />
            <View style={styles.detailCard}>
                <Image source={{ uri: item.image }} style={styles.imageLarge} />
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.price}>₹{item.price}</Text>
                <View style={styles.qtyContainer}>
                    {productInCart ? <>
                        <TouchableOpacity style={styles.qtyBtn} onPress={decreaseQty}>
                            <Text style={styles.qtyText}>-</Text>
                        </TouchableOpacity>
                        <Text style={styles.qtyCount}>
                            {productInCart.qty}
                        </Text>
                        <TouchableOpacity style={styles.qtyBtn} onPress={increaseQty}>
                            <Text style={styles.qtyText}>+</Text>
                        </TouchableOpacity>
                    </>
                        :
                        <Button title="Add To Cart" onPress={increaseQty} />}
                </View>
            </View>
        </SafeAreaView>
    );
};

export default ProductDetailScreen;