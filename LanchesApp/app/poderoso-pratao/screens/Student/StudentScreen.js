import React, { useState, useEffect } from 'react';
import { View, Button, Text, StyleSheet, TouchableOpacity, Image, ScrollView, Alert } from 'react-native';
import { useNavigation, useIsFocused } from '@react-navigation/native';
import axios from 'axios';
import Ionicons from '@expo/vector-icons/Ionicons';

export default function StudentScreen() {
  const navigation = useNavigation();
  const isFocused = useIsFocused();
  const [students, setStudents] = useState([]);

  const loadStudents = () => {
    axios.get('http://192.168.0.41:3000/student/filter/getAll')
      .then(res => setStudents(res.data))
      .catch(err => console.log(err));
  };

  useEffect(() => {
    if (isFocused) {
      loadStudents();
    }
  }, [isFocused]);

  const deleteStudent = (ra) => {
    Alert.alert('Confirm', 'Do you want to delete this student?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          axios.delete(`http://192.168.0.41:3000/student/${ra}`)
            .then(() => loadStudents())
            .catch(err => console.log(err));
        }
      }
    ]);
  };

  return (
    <View style={styles.container}>
      <Button title="Add Student" onPress={() => navigation.navigate('StudentFormScreen')} />
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {students.map((item) => (
          <View key={item.ra} style={styles.card}>
            <Image
              source={{ uri: `data:image/jpeg;base64,${item.photo}` }}
              style={styles.photo}
            />
            <View style={styles.info}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.ra}>RA: {item.ra}</Text>
            </View>
            <View style={styles.icons}>
              <TouchableOpacity onPress={() => navigation.navigate('StudentFormScreen', { student: item })}>
                <Ionicons name="pencil" size={24} color="blue" />
              </TouchableOpacity>
              <TouchableOpacity onPress={() => deleteStudent(item.ra)} style={{ marginTop: 10 }}>
                <Ionicons name="trash" size={24} color="red" />
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  scrollContainer: {
    paddingVertical: 10,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f4f4f4',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    elevation: 2,
  },
  photo: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#ddd',
  },
  info: {
    flex: 1,
    marginLeft: 12,
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  ra: {
    fontSize: 14,
    color: '#666',
  },
  icons: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
