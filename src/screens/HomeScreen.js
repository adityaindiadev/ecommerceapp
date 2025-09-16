import React from 'react';
import { SafeAreaView, FlatList, Text, TouchableOpacity, Image, View } from 'react-native';
import Header from '../components/Header';
import { productsData } from '../constants/products';
import { useApp } from '../context/AppContext';
import styles from '../styles/styles';
import Button from '../components/Button';

const banners = [
    { id: "b1", image: "https://dummyjson.com/image/400x150/008080/ffffff?text=Banner+1" },
    { id: "b2", image: "https://dummyjson.com/image/400x150/008080/ffffff?text=Banner+2" },
    { id: "b3", image: "https://dummyjson.com/image/400x150/008080/ffffff?text=Banner+3" },
];

const HomeScreen = ({ navigation }) => {
    const renderItem = ({ item }) => (
        <TouchableOpacity style={styles.card} onPress={() => navigation.navigate("ProductDetail", { item })}>
            <Image source={{ uri: item.image }} style={styles.image} />
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.price}>₹{item.price}</Text>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={styles.container}>
            <Header title="Home" navigation={navigation} />

            {/* Banner Carousel */}
            <FlatList
                data={banners}
                horizontal
                showsHorizontalScrollIndicator={false}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <Image source={{ uri: item.image }} style={{
                        width: 300,
                        height: 150,
                        // borderRadius: 10,
                        marginRight: 10,
                        // borderWidth:1,
                        resizeMode: 'cover'
                    }} />
                )}
                style={{ margin: 15 }}
            />

            <FlatList
                data={productsData}
                renderItem={renderItem}
                keyExtractor={(item) => item.id}
            />
        </SafeAreaView>
    );
};

export default HomeScreen;
