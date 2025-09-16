import React from 'react';
import { SafeAreaView, FlatList, Text, TouchableOpacity, Image, View } from 'react-native';
import Header from '../components/Header';
import { productsData } from '../constants/products';
import { useApp } from '../context/AppContext';
import styles from '../styles/styles';
import Button from '../components/Button';


const ConfirmationScreen = ({ navigation }) => {

    const { cart, setCart } = useApp();

    function backToHome() {
        setCart([])
        navigation.navigate("Home")
    }

    return (
        <SafeAreaView style={styles.container}>
            <Header title="Order Placed" navigation={navigation} />
            <View style={styles.detailCard}>
                <Text style={styles.successIcon}>✅</Text>
                <Text style={styles.name}>Your order was placed successfully!</Text>
                <Button title="Back to Home" onPress={backToHome} />
            </View>
        </SafeAreaView>
    );
};

export default ConfirmationScreen;
