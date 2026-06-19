import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
// Certifique-se de ter o pacote de ícones instalado (padrão no Expo)
import { Ionicons } from '@expo/vector-icons'; 

export default function CardConcurso({ item, favoritos, alternarFavorito }) {
  // Verifica se este concurso específico está na lista de favoritos
  const ehFavorito = favoritos.includes(item.id);

  return (
    <View style={styles.card}>
      <View style={styles.infoContainer}>
        {/* Nome do Concurso */}
        <Text style={styles.titulo}>{item.nome}</Text>
        
        {/* Detalhes do Edital */}
        <Text style={styles.detalhe}>
          <Text style={styles.bold}>Estado:</Text> {item.estado} | <Text style={styles.bold}>Banca:</Text> {item.banca}
        </Text>
        
        <Text style={styles.detalhe}>
          <Text style={styles.bold}>Vagas:</Text> {item.vagas} | <Text style={styles.bold}>Salário:</Text> {item.salario}
        </Text>

        {/* Badge de Status */}
        <View style={[
          styles.badge, 
          item.status === 'Inscrições Abertas' ? styles.badgeAberto : styles.badgeAguardando
        ]}>
          <Text style={styles.badgeTexto}>{item.status}</Text>
        </View>
      </View>

      {/* Botão de Favoritar (Estrela) */}
      <TouchableOpacity 
        style={styles.botaoFavorito} 
        onPress={() => alternarFavorito(item.id)}
      >
        <Ionicons 
          name={ehFavorito ? "star" : "star-outline"} 
          size={24} 
          color={ehFavorito ? "#FFD700" : "#AEB6BF"} 
        />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#2C3E50', // Cinza azulado/escuro tático
    borderRadius: 8,
    padding: 16,
    marginBottom: 15,
    flexDirection: 'row',
    justifyContent: 'between',
    alignItems: 'center',
    borderLeftWidth: 4,
    borderLeftColor: '#117A65', // Detalhe verde operacional na lateral
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  infoContainer: {
    flex: 1,
    marginRight: 10,
  },
  titulo: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 6,
  },
  detalhe: {
    color: '#BDC3C7', // Cinza claro para leitura rasa
    fontSize: 14,
    marginBottom: 4,
  },
  bold: {
    fontWeight: '600',
    color: '#ECF0F1',
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    alignSelf: 'flex-start',
    marginTop: 6,
  },
  badgeAberto: {
    backgroundColor: '#117A65', // Verde para inscrições abertas
  },
  badgeAguardando: {
    backgroundColor: '#7F8C8D', // Cinza para previstos/banca definida
  },
  badgeTexto: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  botaoFavorito: {
    padding: 8,
  },
});