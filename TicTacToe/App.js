import { StatusBar } from 'expo-status-bar';
import {Text, View, TouchableOpacity } from 'react-native';
import { styles } from './style';
import { useState, useEffect } from 'react';

//Gabriel Gutierri da Costa   RA:082200014
export default function App() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [currentTurn, setCurrentTurn] = useState('X');
  // const [winner, setWinner] = useState(null);

  useEffect(() => {
    const result = checkWinner(board);
    if (result != null) {
      alert(result);
      setBoard(Array(9).fill(null));
    }
  }, [board]);

  function renderButton(index) {
    return (
      <TouchableOpacity key={index} style={styles.button} onPress={() => handleMove(index)}>
        <Text style={styles.buttonText}>{board[index]}</Text>
      </TouchableOpacity>
    );
  }

  function checkWinner(board) {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
      [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
      [0, 4, 8], [2, 4, 6]              // Diagonals
    ];

    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        return `WINNER: ${board[a]}`; // Returns the winner ('X' or 'O')
      }
    }

    if (!board.includes(null)) {
      return "It's a draw!"; // Returns draw if no empty cells remain
    }

    return null; // Returns null if there is no winner
  }

  function handleMove(index) {
    console.log(board[index]);
    if (board[index] != null) return;

    let newBoard = [...board];
    newBoard[index] = currentTurn;
    setCurrentTurn((currentTurn == 'X') ? 'O' : 'X');
    setBoard(newBoard);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tic-Tac-Toe</Text>

      <View style={styles.gridRow}>
        {renderButton(0)}
        {renderButton(1)}
        {renderButton(2)}
      </View>
      <View style={styles.gridRow}>
        {renderButton(3)}
        {renderButton(4)}
        {renderButton(5)}
      </View>
      <View style={styles.gridRow}>
        {renderButton(6)}
        {renderButton(7)}
        {renderButton(8)}
      </View>
      <StatusBar style="auto" />
    </View>
  );
}

