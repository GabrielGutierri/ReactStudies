import React, { useEffect, useState } from 'react';
import {
  View, Text, Button, Alert, ScrollView, StyleSheet, TouchableOpacity, TextInput
} from 'react-native';
import { useNavigation, useIsFocused } from '@react-navigation/native';
import DateTimePicker from '@react-native-community/datetimepicker';
import Ionicons from '@expo/vector-icons/Ionicons';
import axios from 'axios';

export default function DeliveredSnacksScreen() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);
  const [authorizations, setAuthorizations] = useState([]);
  const navigation = useNavigation();
  const isFocused = useIsFocused();

  const loadAuthorizations = async () => {
    const formattedDate = selectedDate.toISOString().split('T')[0];
    try {
      const res = await axios.get(`http://192.168.0.41:3000/authorization/delivered?date=${formattedDate}`);
      setAuthorizations(res.data);
    } catch (err) {
      Alert.alert('Error', 'Error fetching authorizations.');
    }
  };

  useEffect(() => {
    if (isFocused) {
      loadAuthorizations();
    }
  }, [isFocused, selectedDate]);

  return (
    <View style={styles.container}>
      <View style={styles.filterContainer}>
        <Text style={styles.filterLabel}>Date:</Text>
        <TouchableOpacity style={styles.filterButton} onPress={() => setShowPicker(true)}>
          <Ionicons name="calendar-outline" size={18} color="#333" style={{ marginRight: 6 }} />
          <Text style={styles.filterText}>{selectedDate.toLocaleDateString()}</Text>
        </TouchableOpacity>
      </View>

      {showPicker && (
        <DateTimePicker
          value={selectedDate}
          mode="date"
          display="default"
          onChange={(e, d) => {
            setShowPicker(false);
            if (d) setSelectedDate(d);
          }}
        />
      )}

      <ScrollView style={{ marginTop: 20 }}>
        {authorizations.map((a, i) => {
          const dateUTC = new Date(a.date);
          const authorizationDate = new Date(
            dateUTC.getUTCFullYear(),
            dateUTC.getUTCMonth(),
            dateUTC.getUTCDate()
          );

          return (
            <View key={i} style={styles.card}>
              <View style={{ flex: 1 }}>
                <Text style={styles.name}>{a.name}</Text>
                <Text style={styles.info}>RA: {a.ra}</Text>
                <Text style={styles.info}>Date: {authorizationDate.toLocaleDateString()}</Text>
                <Text style={styles.info}>Qty: {a.qty || a.quantity}</Text>
              </View>
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  title: { fontSize: 16, marginBottom: 10 },
  card: {
    flexDirection: 'row',
    padding: 12,
    backgroundColor: '#b5b3b3',
    borderRadius: 8,
    marginBottom: 10,
  },
  name: { fontWeight: 'bold', fontSize: 16 },
  info: { color: '#555' },
  icons: { justifyContent: 'center', alignItems: 'center' },
  filterContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 8,
  },
  filterLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 20,
    backgroundColor: '#f9f9f9',
  },
  filterText: {
    fontSize: 16,
    color: '#333',
  }
});
