import React, { useState } from 'react';
import { NavigationContainer, useFocusEffect } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import GeniusGame from './GeniusGame';

const Stack = createNativeStackNavigator();

function HomeScreen({ navigation }) {
  const [playerName, setPlayerName] = useState('');
  const [highScores, setHighScores] = useState([]);

  // Loads the high scores every time this screen is focused
  useFocusEffect(
    React.useCallback(() => {
      loadHighScores();
    }, [])
  );

  async function loadHighScores() {
    const savedScores = await AsyncStorage.getItem('records');
    if (savedScores) setHighScores(JSON.parse(savedScores));
  }

  function handleStartGame() {
    if (playerName.trim()) {
      navigation.navigate('Game', { playerName });
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to Genius</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter your name"
        value={playerName}
        onChangeText={setPlayerName}
      />

      <TouchableOpacity style={styles.button} onPress={handleStartGame} disabled={!playerName.trim()}>
        <Text style={styles.buttonText}>Start Game</Text>
      </TouchableOpacity>

      <Text style={[styles.title, { marginTop: 20 }]}>High Scores</Text>

      <FlatList
        data={highScores}
        keyExtractor={(_, index) => index.toString()}
        renderItem={({ item }) => (
          <Text style={styles.record}>{item.name} - {item.score} rounds</Text>
        )}
      />
    </View>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Game" component={GeniusGame} options={{ headerShown: false }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, alignItems: 'center' },
  title: { fontSize: 24, fontWeight: 'bold', marginVertical: 10 },
  input: { borderWidth: 1, width: '100%', padding: 10, borderRadius: 8, marginBottom: 10 },
  button: { backgroundColor: '#007AFF', padding: 10, borderRadius: 8, width: '100%', alignItems: 'center' },
  buttonText: { color: 'white', fontWeight: 'bold' },
  record: { fontSize: 16, padding: 4 }
});
