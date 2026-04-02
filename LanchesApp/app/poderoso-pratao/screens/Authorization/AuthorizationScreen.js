import React, { useEffect, useState } from 'react';
import {
  View, Text, Button, Alert, ScrollView, StyleSheet, TouchableOpacity, TextInput
} from 'react-native';
import { useNavigation, useIsFocused } from '@react-navigation/native';
import DateTimePicker from '@react-native-community/datetimepicker';
import Ionicons from '@expo/vector-icons/Ionicons';
import axios from 'axios';

export default function AuthorizationScreen() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);
  const [authorizations, setAuthorizations] = useState([]);
  const navigation = useNavigation();
  const isFocused = useIsFocused();

  const loadAuthorizations = async () => {
    const formattedDate = selectedDate.toISOString().split('T')[0];
    try {
      const res = await axios.get(`http://192.168.0.41:3000/authorization?date=${formattedDate}`);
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

  const deleteAuthorization = async (ra, date) => {
    try {
      await axios.delete(`http://192.168.0.41:3000/authorization?ra=${ra}&date=${date}`);
      loadAuthorizations();
    } catch {
      Alert.alert('Error', 'Error deleting authorization.');
    }
  };

  const deliverSnack = async (ra, date) => {
    const payload = { ra, date };
    try {
      await axios.put(`http://192.168.0.41:3000/authorization/deliver`, payload);
      loadAuthorizations(); // refresh the screen
    } catch {
      Alert.alert('Error', 'Error delivering the snack.');
    }
  };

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

      <Button title="New authorization" onPress={() => navigation.navigate('AuthorizationFormScreen')} />

      <ScrollView style={{ marginTop: 20 }}>
        {authorizations.map((a, i) => {
          const dateUTC = new Date(a.date);
          const authorizationDate = new Date(
            dateUTC.getUTCFullYear(),
            dateUTC.getUTCMonth(),
            dateUTC.getUTCDate()
          );

          const today = new Date();
          const todayNoTime = new Date(today.getFullYear(), today.getMonth(), today.getDate());

          const canEdit = authorizationDate >= todayNoTime;
          const delivered = a.delivered === true;

          return (
            <View key={i} style={styles.card}>
              <View style={{ flex: 1 }}>
                <Text style={styles.name}>{a.name}</Text>
                <Text style={styles.info}>RA: {a.ra}</Text>
                <Text style={styles.info}>Date: {authorizationDate.toLocaleDateString()}</Text>
                <Text style={styles.info}>Qty: {a.qty || a.quantity}</Text>
              </View>

              <View style={styles.icons}>
                {!delivered && canEdit && (
                  <>
                    <TouchableOpacity
                      onPress={() => navigation.navigate('AuthorizationFormScreen', { authorization: a })}
                      style={{ marginBottom: 10 }}
                    >
                      <Ionicons name="pencil" size={24} color="blue" />
                    </TouchableOpacity>

                    <TouchableOpacity onPress={() => deleteAuthorization(a.ra, a.date)} style={{ marginBottom: 10 }}>
                      <Ionicons name="trash" size={24} color="red" />
                    </TouchableOpacity>

                    <TouchableOpacity onPress={() => deliverSnack(a.ra, a.date)}>
                      <Ionicons name="checkmark-circle-outline" size={24} color="green" />
                    </TouchableOpacity>
                  </>
                )}

                {delivered && (
                  <Text style={styles.deliveredLabel}>✅ Delivered</Text>
                )}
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
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    marginBottom: 10
  },
  name: { fontWeight: 'bold', fontSize: 16 },
  info: { color: '#555' },
  icons: { justifyContent: 'center', alignItems: 'center' },
  deliveredLabel: { color: 'green', fontWeight: 'bold' },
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
