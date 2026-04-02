import React, { useState, useEffect } from 'react';
import { View, TextInput, Button, Image, Alert, StyleSheet } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import axios from 'axios';

export default function StudentFormScreen({ route, navigation }) {
  const [ra, setRa] = useState('');
  const [name, setName] = useState('');
  const [photo, setPhoto] = useState(null); // will be the image object
  const [isEditMode, setIsEditMode] = useState(false);

  useEffect(() => {
    if (route.params?.student) {
      const { student } = route.params;
      setRa(student.ra.toString());
      setName(student.name);
      // If the photo comes from the database, it may be an image URL (adjust if needed)
      // If the photo already came as base64, normalize it to { uri }
      if (student.photo) {
        setPhoto({
          uri: `data:image/jpeg;base64,${student.photo}`,
          isServerImage: true // optional flag for control
        });
      }
      setIsEditMode(true);
    }
  }, [route.params]);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.5,
    });

    if (!result.canceled) {
      const asset = result.assets[0];
      setPhoto({
        uri: asset.uri,
        name: 'photo.jpg',
        type: 'image/jpeg',
      });
    }
  };

  const handleSubmit = async () => {
    if (!ra || !name || !photo) {
      Alert.alert('Error', 'All fields are required.');
      return;
    }

    const formData = new FormData();
    formData.append('ra', ra);
    formData.append('name', name);
    formData.append('photo', photo);

    try {
      if (isEditMode) {
        await axios.put(`http://192.168.0.41:3000/student/${ra}`, formData, {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        });
        Alert.alert('Success', 'Student updated successfully.');
      } else {
        await axios.post('http://192.168.0.41:3000/student/', formData, {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        });
        Alert.alert('Success', 'Student registered successfully.');
      }
      navigation.goBack();
    } catch (err) {
      console.error(err);
      Alert.alert('Error', 'Could not save the data.');
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        value={ra}
        onChangeText={setRa}
        placeholder="RA"
        keyboardType="numeric"
        editable={!isEditMode}
        style={styles.input}
      />

      <TextInput
        value={name}
        onChangeText={setName}
        placeholder="Student name"
        style={styles.input}
      />

      <Button title="Select Photo" onPress={pickImage} />
      {photo?.uri && (
        <Image
          source={{ uri: photo.uri }}
          style={styles.image}
        />
      )}

      <Button title={isEditMode ? 'Update' : 'Add'} onPress={handleSubmit} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  input: {
    borderBottomWidth: 1,
    marginBottom: 12
  },
  image: {
    width: 120,
    height: 120,
    marginVertical: 10
  }
});
