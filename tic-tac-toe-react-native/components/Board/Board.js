import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Square from '../Square/Square';
import styles from './Board.styles';

const LINHAS_VENCEDORAS = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // linhas
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // colunas
  [0, 4, 8], [2, 4, 6],            // diagonais
];

function calcularVencedor(squares) {
  for (const [a, b, c] of LINHAS_VENCEDORAS) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
}

// Board controla o tabuleiro, o estado compartilhado e as regras.
export default function Board() {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true); // X inicia

  const vencedor = calcularVencedor(squares);
  const empate = !vencedor && squares.every((s) => s !== null);

  function handleClick(i) {
    // Jogada inválida: casa ocupada ou partida encerrada -> não altera nada
    if (squares[i] || vencedor) return;

    const nextSquares = squares.slice(); // imutabilidade: nova cópia do array
    nextSquares[i] = xIsNext ? 'X' : 'O';
    setSquares(nextSquares);
    setXIsNext(!xIsNext);
  }

  function novoJogo() {
    setSquares(Array(9).fill(null));
    setXIsNext(true);
  }

  let status;
  if (vencedor) status = `Vencedor: ${vencedor}`;
  else if (empate) status = 'Empate';
  else status = `Próximo jogador: ${xIsNext ? 'X' : 'O'}`;

  function renderSquare(i) {
    return <Square key={i} value={squares[i]} onSquareClick={() => handleClick(i)} />;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.status}>{status}</Text>
      {[0, 1, 2].map((linha) => (
        <View key={linha} style={styles.row}>
          {[0, 1, 2].map((coluna) => renderSquare(linha * 3 + coluna))}
        </View>
      ))}
      <TouchableOpacity style={styles.button} onPress={novoJogo}>
        <Text style={styles.buttonText}>Novo Jogo</Text>
      </TouchableOpacity>
    </View>
  );
}
