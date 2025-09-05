import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TextInput, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const DummyScreen = () => {
    const [products, setProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);
    const [search, setSearch] = useState('');
    const [sortType, setSortType] = useState('id');
    const navigation = useNavigation();

    useEffect(() => {
        fetch('https://dummyjson.com/products')
            .then(response => response.json())
            .then(data => {
                setProducts(data.products);
                setFilteredProducts(data.products);
            });
    }, []);

    useEffect(() => {
        let sortedProducts = [...filteredProducts];
        sortedProducts.sort((a, b) => (a[sortType] > b[sortType] ? 1 : -1));
        setFilteredProducts(sortedProducts);
    }, [sortType]);

    const handleSearch = (text) => {
        setSearch(text);
        if (text) {
            const filtered = products.filter(product =>
                Object.values(product).some(value =>
                    value.toString().toLowerCase().includes(text.toLowerCase())
                )
            );
            setFilteredProducts(filtered);
        } else {
            setFilteredProducts(products);
        }
    };

    return (
        <View style={styles.container}>
            <TextInput
                style={styles.searchBar}
                placeholder="Search products..."
                value={search}
                onChangeText={handleSearch}
            />
            <View style={styles.sortButtons}>
                <TouchableOpacity onPress={() => setSortType('id')} style={styles.button}><Text>Sort by ID</Text></TouchableOpacity>
                <TouchableOpacity onPress={() => setSortType('price')} style={styles.button}><Text>Sort by Price</Text></TouchableOpacity>
            </View>
            <FlatList
                data={filteredProducts}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <TouchableOpacity style={styles.productCard} onPress={() => navigation.navigate('ProductDetail', { product: item })}>
                        <Image source={{ uri: item.thumbnail }} style={styles.image} />
                        <View>
                            <Text style={styles.title}>{item.title}</Text>
                            <Text style={{color:'black'}}>Price: ${item.price}</Text>
                        </View>
                    </TouchableOpacity>
                )}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, padding: 10 },
    searchBar: { height: 40, borderColor: 'gray', borderWidth: 1, marginBottom: 10, paddingHorizontal: 10 },
    sortButtons: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
    button: { padding: 10, backgroundColor: '#ddd', borderRadius: 5 },
    productCard: { flexDirection: 'row', padding: 10, borderBottomWidth: 1, borderColor: '#ccc', alignItems: 'center' },
    image: { width: 50, height: 50, marginRight: 10 },
    title: { fontSize: 16, fontWeight: 'bold' }
});

export default DummyScreen;
