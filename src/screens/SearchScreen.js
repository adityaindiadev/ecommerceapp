import React, { useState } from 'react';
import { SafeAreaView, FlatList, Text, TouchableOpacity, Image, View, TextInput } from 'react-native';
import Header from '../components/Header';
import { productsData } from '../constants/products';
import { useApp } from '../context/AppContext';
import styles from '../styles/styles';
import Button from '../components/Button';

const SearchScreen = ({ navigation }) => {
    const [query, setQuery] = useState("");
    const filteredProducts = productsData.filter((p) =>
        p.name.toLowerCase().includes(query.toLowerCase())
    );
    const renderItem = ({ item }) => (
        <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate("ProductDetail", { item })}
        >
            <Image source={{ uri: item.image }} style={styles.image} />
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.price}>₹{item.price}</Text>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={styles.container}>
            <Header title="Search" navigation={navigation} showSearchIcon={false} />
            <TextInput
                style={styles.searchBar}
                placeholder="Search products..."
                value={query}
                onChangeText={setQuery}
            />
            <FlatList
                data={filteredProducts}
                renderItem={renderItem}
                keyExtractor={(item) => item.id}
            />
        </SafeAreaView>
    );
};

export default SearchScreen;