import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, Button, FlatList, StyleSheet } from 'react-native';
import { insertCategory, listCategories } from '../database/db';

export default function CategoryFormScreen() {
    const [name, setName] = useState('');
    const [categories, setCategories] = useState([]);

    useEffect(() => {
        refreshList();
    }, []);

    const refreshList = () => {
        const list = listCategories();
        setCategories(list);
    };

    const saveCategory = () => {
        insertCategory(name);
        setName('');
        refreshList();
    };

    return (
        <View style={styles.container}>
            <TextInput placeholder="Category Name" value={name} onChangeText={setName} style={styles.input} />
            <Button title="Save Category" onPress={saveCategory} />
            <FlatList
                data={categories}
                keyExtractor={item => item.id.toString()}
                renderItem={({ item }) => (
                    <View style={styles.item}>
                        <Text>{item.name}</Text>
                    </View>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20 },
    input: { borderWidth: 1, borderRadius: 8, padding: 8, marginBottom: 10 },
    item: { marginTop: 10, padding: 10, borderWidth: 1, borderRadius: 6 },
});
