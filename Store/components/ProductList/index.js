import {
    Text, TouchableOpacity, View, Image
} from 'react-native';
import AntDesign from '@expo/vector-icons/AntDesign';
import styles from './style';

export default function ProductListing({product, onAddToCart}) {
    return (
        <View style={styles.product}>
            <View style={styles.productTexts}>
                <Text style={styles.nameText}> {product.description}</Text>
                <Text style={styles.priceText}>$ {product.price.toFixed(2)} - Category: {product.category}</Text>
            </View>
            <View style={styles.actionButtons}>
                <TouchableOpacity onPress={() => onAddToCart(product.id)}>
                    <AntDesign name="shoppingcart" size={24} color="black" />
                </TouchableOpacity>
            </View>
        </View>
    );
};
