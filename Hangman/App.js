import { StatusBar } from 'expo-status-bar';
import { Text, View, Image, TouchableOpacity, Alert } from 'react-native';
import { styles } from './styles';
import { useEffect, useState } from 'react';
import imageGallows from './assets/hole.png';
import imageHead from './assets/hole1.png';
import imageTorso from './assets/hole2.png';
import imageArm1 from './assets/hole3.png';
import imageArm2 from './assets/hole4.png';
import imageLeg1 from './assets/hole5.png';
import imageLeg2 from './assets/hole6.png';

const hangmanImages = [
  imageGallows,
  imageHead,
  imageTorso,
  imageArm1,
  imageArm2,
  imageLeg1,
  imageLeg2,
];

const wordList = [
  { word: 'banana', hint: 'Yellow fruit' },
  { word: 'computer', hint: 'Data processing machine' },
  { word: 'ocean', hint: 'Large body of salt water' },
  { word: 'guitar', hint: 'String musical instrument' },
  { word: 'mountain', hint: 'Large natural elevation of terrain' },
  { word: 'elephant', hint: 'Largest land animal' },
  { word: 'brazil', hint: 'Country in South America' },
  { word: 'internet', hint: 'Global computer network' },
  { word: 'lightning', hint: 'Electrical phenomenon during storms' },
  { word: 'astronaut', hint: 'Person who travels to space' },
];

export default function App() {
  //Gabriel Foramilio Araujo  RA: 082200018
  //Gabriel Gutierri da Costa RA: 082200014

  const [imageIndex, setImageIndex] = useState(0);
  const [currentWord, setCurrentWord] = useState('');
  const [hint, setHint] = useState('');
  const [guessedWord, setGuessedWord] = useState('');
  const [displayWord, setDisplayWord] = useState('');
  const [guessedLetters, setGuessedLetters] = useState([]);
  const [previousWord, setPreviousWord] = useState('');

  useEffect(() => {
    pickNewWord();
  }, []);

  useEffect(() => {
    updateDisplayWord();
    checkVictory();
  }, [guessedWord, currentWord]);

  useEffect(() => {
    if (imageIndex == 6) {
      Alert.alert('You lost!', `The word was: ${currentWord}`, [{ text: 'Try again', onPress: pickNewWord }]);
    }
  }, [imageIndex]);

  function pickNewWord() {
    let newWord;
    do {
      const drawn = wordList[Math.floor(Math.random() * wordList.length)];
      newWord = drawn.word;
      setHint(drawn.hint);
    } while (newWord === previousWord);

    setCurrentWord(newWord);
    setGuessedWord('_'.repeat(newWord.length));
    setPreviousWord(newWord);
    setImageIndex(0);
    setGuessedLetters([]);
  }

  function advanceHangmanImage() {
    if (imageIndex < hangmanImages.length - 1) {
      setImageIndex(imageIndex + 1);
    }
  }

  function makeGuess(letter) {
    if (!guessedLetters.includes(letter)) {
      setGuessedLetters((prev) => [...prev, letter]);

      if (currentWord.includes(letter)) {
        let newGuessedWord = guessedWord.split('');
        for (let i = 0; i < currentWord.length; i++) {
          if (currentWord[i] === letter) {
            newGuessedWord[i] = letter;
          }
        }
        setGuessedWord(newGuessedWord.join(''));
      } else {
        advanceHangmanImage();
      }
    }
  }

  function updateDisplayWord() {
    setDisplayWord(
      guessedWord.split('').map((char, i) => (char === '_' ? '_' : currentWord[i])).join(' ')
    );
  }

  function checkVictory() {
    if (guessedWord === currentWord) {
      Alert.alert('Congratulations!', 'You won!', [{ text: 'Play again', onPress: pickNewWord }]);
    }
  }

  function renderKeyboard() {
    return (
      <View style={styles.keyboardContainer}>
        {'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map((letter) => {
          const letterGuessed = guessedLetters.includes(letter);
          return (
            <TouchableOpacity
              key={letter}
              style={styles.keyButton}
              onPress={() => makeGuess(letter.toLowerCase())}
              disabled={letterGuessed}
            >
              <Text style={styles.keyText}>{letter}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      <View style={styles.hangmanContainer}>
        <Image style={styles.hangmanImage} source={hangmanImages[imageIndex]} />
      </View>
      <View style={styles.wordContainer}>
        <Text style={styles.wordHint}>Hint: {hint}</Text>
        <Text style={styles.wordText}>{displayWord}</Text>
      </View>
      {renderKeyboard()}
    </View>
  );
}
