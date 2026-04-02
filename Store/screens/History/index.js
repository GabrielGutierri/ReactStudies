import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { styles } from './style';
import * as db from '../../database/db';
import SaleHistoryItem from '../../components/SaleHistory';
import { useState, useEffect } from 'react';

export default function HistoryScreen() {
    const [purchases, setPurchases] = useState([]);

    useEffect(() => {
        loadData();
    }, []);

    async function loadData() {
        try {
            let purchases = await db.listHistory();
            setPurchases(purchases);
        } catch (ex) {
            console.log(ex.toString());
        }
    }

    return (
        <View style={styles.container}>
            <View style={{ flexDirection: 'row', justifyContent: 'flex-end', padding: 10, alignItems: 'center' }}>
                <TouchableOpacity
                    style={{
                        backgroundColor: '#007bff',
                        paddingVertical: 8,
                        paddingHorizontal: 16,
                        borderRadius: 8,
                    }}
                    onPress={loadData}
                >
                    <Text style={{ color: 'white', fontWeight: 'bold' }}>Refresh</Text>
                </TouchableOpacity>
            </View>

            <ScrollView style={styles.purchaseList}>
                {
                    purchases.map((purchase, index) => (
                        <SaleHistoryItem purchase={purchase} key={index}> </SaleHistoryItem>
                    ))
                }
            </ScrollView>
        </View>
    );
}
