import React, { useState } from 'react';
import { StyleSheet, Text, View, FlatList, Image, TouchableOpacity, ScrollView } from 'react-native';

import MaterialIcons from '@expo/vector-icons/MaterialIcons';


export default function CardJogador({ item, favoritos, alternarFavorito }) {
  const salvo = favoritos.includes(item.id);

  return (
    <View style={styles.card}>
      <Image source={{ uri: item.foto }} style={styles.imagem} />

      <Text style={styles.nomePais}>{item.pais}</Text>
      <Text style={styles.nomeJogador}>{item.jogador}</Text>
      <Text style={styles.posicao}>{item.posicao}</Text>

      <View style={styles.divisor} />

      <View style={styles.linhaContainer}>
        <View style={styles.statusContainer}>
          <Text style={styles.statusText}>🏢 Clube: {item.clube}</Text>
          <Text style={styles.statusText}>⚽ Gols: {item.gols}</Text>
          <Text style={styles.statusText}>👟 Assistências: {item.assistencias}</Text>
        </View>

        <TouchableOpacity onPress={() => alternarFavorito(item.id)}>
            <MaterialIcons
            name={salvo ? "bookmark" : "bookmark-add"}
            size={54}
            color={salvo ? "gold" : "black"}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#006A4E',
    marginBottom: 20,
    padding: 16,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#1F356C',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 5,
  },
  imagem: {
    width: '100%',
    height: 300,
    borderRadius: 18,
    backgroundColor: '#132247',
  },
  nomePais: {
    color: '#FFD700',
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    marginTop: 16,
    letterSpacing: 1.5,
  },
  nomeJogador: {
    color: '#FFF',
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 2,
  },
  posicao: {
    color: '#8A9BB4',
    fontSize: 15,
    fontWeight: '500',
    marginTop: 2,
  },
  divisor: {
    height: 1,
    backgroundColor: '#1F356C',
    marginVertical: 14,
  },
  statusContainer: {
    gap: 6,
    flex: 1,
  },
  statusText: {
    color: '#F4F5F7',
    fontSize: 15,
  },
  linhaContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
});