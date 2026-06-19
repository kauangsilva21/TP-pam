import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView } from 'react-native';

export default function Sobre({ navigation }) {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <Text style={styles.backText}>← Voltar</Text>
      </TouchableOpacity>

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <Text style={styles.headerTitle}>Sobre o App</Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>👮 Nosso Objetivo</Text>
          <Text style={styles.cardText}>
            Este aplicativo foi desenvolvido com a missão de centralizar, mapear e 
            <Text style={styles.highlight}> indicar as principais oportunidades de concursos da Polícia Militar </Text> 
            ao redor do país.
          </Text>
          <Text style={styles.cardText}>
            Seja para acompanhar os editais publicados, descobrir vagas iminentes ou 
            salvar seus estados favoritos para prestar o certame, nossa plataforma 
            reúne dados essenciais de forma simples, direta e tática.
          </Text>
        </View>

        <View style={styles.infoSection}>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Versão</Text>
            <Text style={styles.infoValue}>1.0.0</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Desenvolvedor</Text>
            <Text style={styles.infoValue}>Kn ds</Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1C2833',
    paddingTop: 60,
  },
  backButton: {
    paddingHorizontal: 20,
    marginBottom: 10,
  },
  backText: {
    color: '#AEB6BF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  scrollContainer: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  headerTitle: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 25,
  },
  card: {
    backgroundColor: '#2C3E50',
    borderRadius: 20,
    padding: 22,
    borderWidth: 1,
    borderColor: '#34495E',
    borderLeftWidth: 4,
    borderLeftColor: '#117A65',
    marginBottom: 25,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 15,
  },
  cardText: {
    fontSize: 16,
    color: '#ECF0F1',
    lineHeight: 24,
    marginBottom: 15,
  },
  highlight: {
    color: '#117A65',
    fontWeight: 'bold',
  },
  infoSection: {
    backgroundColor: '#2C3E50',
    borderRadius: 20,
    paddingVertical: 10,
    paddingHorizontal: 22,
    borderWidth: 1,
    borderColor: '#34495E',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#34495E',
  },
  infoLabel: {
    fontSize: 15,
    color: '#AEB6BF',
    fontWeight: '600',
  },
  infoValue: {
    fontSize: 15,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});