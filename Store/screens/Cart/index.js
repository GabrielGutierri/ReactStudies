import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { styles } from './style';
import * as db from '../../database/db';
import ProductListing from '../../components/ProductList';
import { useState, useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import { Picker } from '@react-native-picker/picker';

export default function CartScreen() {
    const navigation = useNavigation();
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState('All');

    useEffect(() => {
        loadData();
    }, []);

    useEffect(() => {
        filterProducts();
    }, [selectedCategory]);

    async function loadData() {
        let cats = [];
        cats.push({ id: -1, name: 'All' });
        let dbCategories = await db.listCategories();
        console.log(dbCategories);
        cats.push(...dbCategories);
        setCategories(cats);

        let products = await db.filterProducts();
        setProducts(products);
    }

    async function filterProducts() {
        let products = (selectedCategory == 'All')
            ? await db.filterProducts(null)
            : await db.filterProducts(selectedCategory);
        setProducts(products);
    }

    async function addToCart(id) {
        await db.addToCart(id, 1);
        filterProducts();
    }

    return (
        <View style={styles.container}>
            {/* Row with Picker on the left and button on the right */}
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', padding: 10, alignItems: 'center' }}>
                {/* Category Picker */}
                <Picker
                    selectedValue={selectedCategory}
                    style={{ width: 180 }}
                    onValueChange={(itemValue) => {
                        if (itemValue !== selectedCategory) {
                            console.log(itemValue);
                            setSelectedCategory(itemValue);
                        }
                    }}
                >
                    {categories.map((cat, index) => (
                        <Picker.Item key={index} label={cat.name} value={cat.name} />
                    ))}
                </Picker>

                {/* "Go to Checkout" button */}
                <TouchableOpacity
                    style={{
                        backgroundColor: '#007bff',
                        paddingVertical: 8,
                        paddingHorizontal: 16,
                        borderRadius: 8,
                    }}
                    onPress={() => navigation.navigate('CheckoutScreen')}
                >
                    <Text style={{ color: 'white', fontWeight: 'bold' }}>Go to Checkout</Text>
                </TouchableOpacity>
            </View>

            <ScrollView style={styles.productList}>
                {
                    products.map((product, index) => (
                        <ProductListing product={product} onAddToCart={addToCart} key={index}> </ProductListing>
                    ))
                }
            </ScrollView>
        </View>
    );
}
