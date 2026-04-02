import React, { useEffect, useState } from 'react';
import {
  View, Text, TextInput, Button, StyleSheet, Alert
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import axios from 'axios';
import { Picker } from '@react-native-picker/picker';

export default function AuthorizationFormScreen({ route, navigation }) {
  const [date, setDate] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);
  const [qty, setQty] = useState('1');
  const [student, setStudent] = useState(null);
  const [students, setStudents] = useState([]);
  const [isEditMode, setIsEditMode] = useState(false);

  useEffect(() => {
    axios.get('http://192.168.0.41:3000/student/filter/getAll')
      .then(res => setStudents(res.data))
      .catch(() => Alert.alert('Error', 'Error loading students.'));

    if (route.params?.authorization) {
      const a = route.params.authorization;
      setIsEditMode(true);
      setDate(new Date(a.date));
      setQty(a.quantity?.toString());

      // Fetch the student for this authorization
      axios.get('http://192.168.0.41:3000/student/filter/getAll')
        .then(res => {
          const found = res.data.find(s => s.ra === a.ra);
          setStudent(found || { ra: a.ra, name: 'Student not found' });
        })
        .catch(() => setStudent({ ra: a.ra, name: 'Error fetching student' }));
    }
  }, [route.params]);

  const handleSave = async () => {
    if (!student || !qty || Number(qty) < 1 || Number(qty) > 3) {
      return Alert.alert('Error', 'Please check the fields. Snack quantity must be between 1 and 3.');
    }

    const payload = {
      ra: student.ra,
      date: date.toISOString().split('T')[0],
      quantity: Number(qty)
    };

    try {
      if (isEditMode) {
        await axios.put(
          `http://192.168.0.41:3000/authorization?raQuery=${student.ra}&dateQuery=${date.toISOString().split('T')[0]}`,
          payload
        );
        Alert.alert('Success', 'Authorization updated.');
      } else {
        await axios.post('http://192.168.0.41:3000/authorization', payload);
        Alert.alert('Success', 'Authorization registered.');
      }
      navigation.goBack();
    } catch (err) {
      console.log(err);
      Alert.alert('Error', err.response?.data?.message || 'Error saving authorization.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Release date:</Text>
      <Button
        title={date.toLocaleDateString()}
        onPress={() => setShowPicker(true)}
        disabled={isEditMode}
      />
      {showPicker && (
        <DateTimePicker
          value={date}
          mode="date"
          display="default"
          onChange={(e, d) => {
            setShowPicker(false);
            if (d) setDate(d);
          }}
        />
      )}

      {isEditMode ? (
        <>
          <Text style={styles.label}>Student RA:</Text>
          <Text style={styles.value}>{student?.ra}</Text>

          <Text style={styles.label}>Name:</Text>
          <Text style={styles.value}>{student?.name}</Text>
        </>
      ) : (
        <>
          <Text style={styles.label}>Select the student:</Text>
          <Picker
            selectedValue={student?.ra}
            onValueChange={(selectedRa) => {
              const selected = students.find(s => s.ra === selectedRa);
              setStudent(selected);
            }}
          >
            <Picker.Item label="Select..." value={null} />
            {students.map(s => (
              <Picker.Item key={s.ra} label={`${s.name} (${s.ra})`} value={s.ra} />
            ))}
          </Picker>
        </>
      )}

      <Text style={styles.label}>Snack quantity (max 3):</Text>
      <TextInput
        keyboardType="numeric"
        value={qty}
        onChangeText={setQty}
        style={styles.input}
        maxLength={1}
      />

      <Button title={isEditMode ? 'Update' : 'Save'} onPress={handleSave} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  label: { fontSize: 16, marginTop: 12 },
  value: { fontSize: 18, fontWeight: 'bold', marginBottom: 8 },
  input: {
    borderBottomWidth: 1,
    marginBottom: 16,
    fontSize: 16
  }
});
