import React, { useEffect, useRef, useState } from 'react';
import { View, TouchableOpacity, Alert, StyleSheet, Animated, Text, Vibration } from 'react-native';
import { Audio } from 'expo-av';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Colors and associated sounds
const COLORS = ['red', 'green', 'blue', 'yellow'];
const TIME_LIMIT = 5000; // Time limit for the player to respond

const SOUND_FILES = {
  red: require('./assets/sounds/red.mp3'),
  green: require('./assets/sounds/green.mp3'),
  blue: require('./assets/sounds/blue.mp3'),
  yellow: require('./assets/sounds/yellow.mp3'),
};

const SOUND_SUCCESS = require('./assets/sounds/success.mp3');
const SOUND_ERROR = require('./assets/sounds/error.mp3');

export default function GeniusGame({ route, navigation }) {
  const { playerName } = route.params;

  const [sequence, setSequence] = useState([]);
  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [highScores, setHighScores] = useState([]);
  const [highlightedColor, setHighlightedColor] = useState(null);
  const [isShowingSequence, setIsShowingSequence] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const timeoutRef = useRef(null);
  const timerAnim = useRef(new Animated.Value(1)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const colorSounds = useRef({});
  const feedbackSounds = useRef({});

  useEffect(() => {
    Audio.setAudioModeAsync({ playsInSilentModeIOS: true });
    loadSounds();
    loadHighScores();
  }, []);

  // Loads all sounds at startup
  async function loadSounds() {
    for (const color of COLORS) {
      const { sound } = await Audio.Sound.createAsync(SOUND_FILES[color]);
      colorSounds.current[color] = sound;
    }

    const success = await Audio.Sound.createAsync(SOUND_SUCCESS);
    const error = await Audio.Sound.createAsync(SOUND_ERROR);
    feedbackSounds.current.success = success.sound;
    feedbackSounds.current.error = error.sound;

    startNewGame();
  }

  async function playColor(color) {
    setHighlightedColor(color);
    const sound = colorSounds.current[color];
    if (sound) {
      await sound.stopAsync();
      await sound.setPositionAsync(0);
      await sound.playAsync();
    }
    await animateColorFlash();
    setHighlightedColor(null);
  }

  async function animateColorFlash() {
    return new Promise((resolve) => {
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 1.3,
          duration: 150,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 150,
          useNativeDriver: true,
        }),
      ]).start(resolve);
    });
  }

  async function playSequence(seq) {
    setIsShowingSequence(true);
    for (const color of seq) {
      await playColor(color);
      await new Promise(resolve => setTimeout(resolve, 300));
    }
    setIsShowingSequence(false);
    startTimer();
  }

  function startTimer() {
    clearTimeout(timeoutRef.current);
    timerAnim.setValue(1);
    Animated.timing(timerAnim, {
      toValue: 0,
      duration: TIME_LIMIT,
      useNativeDriver: false,
    }).start();

    timeoutRef.current = setTimeout(() => {
      handleGameOver();
    }, TIME_LIMIT);
  }

  function restartTimer() {
    clearTimeout(timeoutRef.current);
    startTimer();
  }

  function startNewGame() {
    setIsPlaying(true);
    setSequence([]);
    setStepIndex(0);
    addColorToSequence(true);
  }

  function addColorToSequence(isFirst = false) {
    const nextColor = COLORS[Math.floor(Math.random() * COLORS.length)];
    const newSequence = isFirst ? [nextColor] : [...sequence, nextColor];
    setSequence(newSequence);
    setStepIndex(0);
    setTimeout(() => {
      playSequence(newSequence);
    }, 100);
  }

  function handleColorPress(color) {
    if (!isPlaying || isShowingSequence) return;

    playColor(color);

    if (color !== sequence[stepIndex]) {
      Vibration.vibrate(300);
      playFeedbackSound('error');
      setTimeout(() => {
        setHighlightedColor(null);
        handleGameOver();
      }, 400);
      return;
    }

    if (stepIndex + 1 === sequence.length) {
      clearTimeout(timeoutRef.current);
      playFeedbackSound('success');
      setShowSuccess(true);
      setTimeout(() => {
        setShowSuccess(false);
        addColorToSequence();
      }, 1200);
    } else {
      setStepIndex(stepIndex + 1);
      restartTimer();
    }
  }

  async function playFeedbackSound(type) {
    const sound = feedbackSounds.current[type];
    if (sound) {
      await sound.stopAsync();
      await sound.setPositionAsync(0);
      await sound.playAsync();
    }
  }

  async function handleGameOver() {
    clearTimeout(timeoutRef.current);
    setIsPlaying(false);

    const finalScore = Math.max(0, sequence.length - 1);
    const newRecord = { name: playerName, score: finalScore };
    const updatedRecords = [...highScores, newRecord]
      .sort((a, b) => b.score - a.score)
      .slice(0, 10);

    setHighScores(updatedRecords);
    await AsyncStorage.setItem('records', JSON.stringify(updatedRecords));

    Alert.alert('Game Over', `You scored ${finalScore} rounds.`, [
      { text: 'Back', onPress: () => navigation.goBack() },
    ]);
  }

  async function loadHighScores() {
    const saved = await AsyncStorage.getItem('records');
    if (saved) setHighScores(JSON.parse(saved));
  }

  return (
    <View style={styles.container}>
      {isPlaying && !isShowingSequence && (
        <View style={styles.timerBarContainer}>
          <Animated.View
            style={[
              styles.timerBar,
              {
                width: timerAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: ['0%', '100%'],
                }),
                backgroundColor: timerAnim.interpolate({
                  inputRange: [0, 0.5, 1],
                  outputRange: ['red', 'yellow', 'green'],
                }),
              },
            ]}
          />
        </View>
      )}

      {showSuccess && (
        <Text style={styles.successText}>✅ Correct sequence!</Text>
      )}

      <View
        style={[styles.grid, isShowingSequence && { opacity: 0.4 }]}
        pointerEvents={isShowingSequence ? 'none' : 'auto'}
      >
        {COLORS.map((color) => (
          <Animated.View key={color} style={{ transform: [{ scale: highlightedColor === color ? scaleAnim : 1 }] }}>
            <TouchableOpacity
              style={[
                styles.colorButton,
                { backgroundColor: color },
                highlightedColor === color && styles.active,
              ]}
              onPress={() => handleColorPress(color)}
            />
          </Animated.View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 20, justifyContent: 'center' },
  colorButton: { width: 100, height: 100, margin: 10, borderRadius: 10 },
  active: { opacity: 0.4, borderWidth: 3, borderColor: 'white' },
  timerBarContainer: { width: '80%', height: 10, backgroundColor: '#ccc', borderRadius: 5, marginVertical: 10 },
  timerBar: { height: '100%', borderRadius: 5 },
  successText: { fontSize: 24, fontWeight: 'bold', color: 'green', marginTop: 10 },
});
