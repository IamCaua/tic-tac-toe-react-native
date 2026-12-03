import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import styles from './Square.styles';

// Square recebe por props o valor a exibir e a função de clique.
export default function Square({ value, onSquareClick }) {
  return (
    <TouchableOpacity style={styles.square} onPress={onSquareClick} activeOpacity={0.7}>
      <Text style={[styles.text, value === 'X' ? styles.textX : styles.textO]}>
        {value}
      </Text>
    </TouchableOpacity>
  );
}
