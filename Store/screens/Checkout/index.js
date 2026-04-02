import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, Alert } from 'react-native';
import { styles } from './style';
import * as db from '../../database/db';
import { useNavigation } from '@react-navigation/native';
import CartItem from '../../components/CartItem';

export default function CheckoutScreen() {
    const [cart, setCart] = useState([]);
    const [total, setTotal] = useState(0);
    const navigation = useNavigation();

    useEffect(() => {
        loadCart();
    }, []);

    async function loadCart() {
        const items = await db.listCart();
        setCart(items);
        calculateTotal(items);
    }

    function calculateTotal(items) {
        const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
        setTotal(total);
    }

    async function changeQuantity(cartId, newQuantity) {
        await db.updateCartQty(cartId, parseInt(newQuantity));
        loadCart();
    }

    async function removeItem(cartId) {
        await db.removeFromCart(cartId);
        loadCart();
    }

    async function finalizePurchase() {
        await db.insertHistory();
        await db.clearCart();
        Alert.alert("Purchase completed successfully!");
        navigation.goBack();
    }

    return (
        <View style={styles.container}>
            <FlatList
                data={cart}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <CartItem
                        item={item}
                        onChangeQty={changeQuantity}
                        onRemove={removeItem}
                    />
                )}
            />

            <Text style={styles.total}>Total: $ {total.toFixed(2)}</Text>

            <View style={styles.footer}>
                <TouchableOpacity style={styles.button} onPress={() => navigation.goBack()}>
                    <Text style={styles.buttonText}>Continue shopping</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.finalizeButton} onPress={finalizePurchase}>
                    <Text style={styles.buttonText}>Finish Purchase</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}
