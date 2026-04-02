import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { insertProduct, updateProduct, deleteProduct } from '../database/db';

export default function ProductFormScreen() {
    const navigation = useNavigation();
    const route = useRoute();
    const product = route.params?.product;

    const [code, setCode] = useState(product?.code || '');
    const [category, setCategory] = useState(product?.category || '');
    const [description, setDescription] = useState(product?.description || '');
    const [price, setPrice] = useState(product?.price?.toString() || '');

    const saveOrUpdate = () => {
        const data = { code: code, category: category, description: description, price: parseFloat(price) };
        if (product) {
            updateProduct({ ...data, id: product.id });
        } else {
            insertProduct(data);
        }
        navigation.goBack();
    };

    const remove = () => {
        deleteProduct(product.id);
        navigation.goBack();
    };

    return (
        <View style={styles.container}>
            <TextInput placeholder="Code" value={code} onChangeText={setCode} style={styles.input} />
            <TextInput placeholder="Category" value={category} onChangeText={setCategory} style={styles.input} />
            <TextInput placeholder="Description" value={description} onChangeText={setDescription} style={styles.input} />
            <TextInput placeholder="Price" value={price} onChangeText={setPrice} keyboardType="numeric" style={styles.input} />
            <Button title={product ? "Update" : "Save"} onPress={saveOrUpdate} />
            {product && <Button title="Delete" onPress={remove} color="red" />}
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20 },
    input: { borderWidth: 1, borderRadius: 8, padding: 8, marginBottom: 10 },
});
