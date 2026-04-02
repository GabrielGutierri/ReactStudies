import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { styles } from './style';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

export default function CartItem({ item, onChangeQty, onRemove }) {
    const increase = () => onChangeQty(item.id, item.quantity + 1);
    const decrease = () => {
        if (item.quantity > 1) onChangeQty(item.id, item.quantity - 1);
    };

    return (
        <View style={styles.item}>
            <Text style={styles.description}>{item.description}</Text>
            <Text>Price: $ {item.price.toFixed(2)}</Text>
            <View style={styles.row}>
                <View style={styles.rowQty}>
                    <Text style={{ marginRight: 8 }}>Qty:</Text>

                    <TouchableOpacity style={styles.qtyButton} onPress={decrease}>
                        <Text style={styles.buttonText}>-</Text>
                    </TouchableOpacity>

                    <Text style={styles.qtyText}>{item.quantity}</Text>

                    <TouchableOpacity style={styles.qtyButton} onPress={increase}>
                        <Text style={styles.buttonText}>+</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.rowDelete}>
                    <TouchableOpacity onPress={() => onRemove(item.id)}>
                        <MaterialCommunityIcons name="delete" size={30} color="black" />
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
}
