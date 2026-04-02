import {
    Text, View
} from 'react-native';
import {styles} from './style';

function formatDate(utcDateString) {
    const dateUtc = new Date(utcDateString + 'Z'); // force UTC
    const date = new Date(dateUtc.getTime());

    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();

    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');

    return `${day}/${month}/${year} ${hours}:${minutes}`;
}

export default function SaleHistoryItem({purchase}) {
    return (
        <View style={styles.product}>
            <View style={styles.productTexts}>
                <Text style={styles.nameText}>{purchase.productDescription}</Text>
                <Text style={styles.priceText}>$ {purchase.pricePaid.toFixed(2)} - Category: {purchase.productCategory} - Qty: {purchase.quantity}</Text>
                <Text style={styles.priceText}>{formatDate(purchase.purchaseDate)}</Text>
            </View>
        </View>
    );
};
