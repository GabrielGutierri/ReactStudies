import React, { useEffect, useState } from 'react';
import { View, Text, Button, FlatList, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { listProducts } from '../database/db';

export default function ProductsScreen() {
    const navigation = useNavigation();
    const [products, setProducts] = useState([]);

    useEffect(() => {
        //refreshList();
    }, []);

    const refreshList = () => {
        const list = listProducts();
        setProducts(list);
    };

    return (
        <View style={styles.container}>
            <FlatList
                data={products}
                keyExtractor={item => item.id.toString()}
                renderItem={({ item }) => (
                    <View style={styles.productItem}>
                        <Text style={styles.productText}>{item.code} - {item.description}</Text>
                        <Text style={styles.productText}>Category: {item.category}</Text>
                        <Text style={styles.productText}>Price: $ {item.price.toFixed(2)}</Text>
                        <Button title="Edit" onPress={() => navigation.navigate('ProductFormScreen', { product: item })} />
                    </View>
                )}
            />
            <Button title="Add Product" onPress={() => navigation.navigate('ProductFormScreen')} />
            <Button title="Category Manager" onPress={() => navigation.navigate('CategoryFormScreen')} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20 },
    productItem: { marginBottom: 15, padding: 10, borderWidth: 1, borderRadius: 8 },
    productText: { fontSize: 16 },
});
