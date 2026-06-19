import React from 'react';
import { StyleSheet, Text, View, FlatList, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native'; 

export default function Configuracao() {
  const navigation = useNavigation();

  const opcoesConfig = [
    {
      id: '1',
      title: 'Editar Perfil',
      icon: '👤',
      screen: 'EditarPerfil' 
    },
    {
      id: '2',
      title: 'Sobre',
      icon: 'ℹ️',
      screen: 'Sobre' 
    },
    {
      id: '3',
      title: 'Sair',
      icon: '🚪',
      screen: 'Login',
      isExit: true
    }
  ];

  const renderItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.itemContainer} 
      onPress={() => item.screen && navigation.navigate(item.screen)}
    >
      <View style={styles.itemLeft}>
        <Text style={styles.icon}>{item.icon}</Text>
        <Text style={[styles.itemText, item.isExit && styles.exitText]}>
          {item.title}
        </Text>
      </View>
      <Text style={styles.arrow}>›</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.headerTitle}>Configurações</Text>
      
      <FlatList
        data={opcoesConfig}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContainer}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1C2833',
    paddingTop: 60,
  },
  headerTitle: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#FFFFFF',
    paddingHorizontal: 20,
    marginBottom: 25,
  },
  listContainer: {
    paddingHorizontal: 20,
  },
  itemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#2C3E50',
    padding: 18,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#34495E',
    marginBottom: 15,
  },
  itemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    fontSize: 24,
    marginRight: 15,
  },
  itemText: {
    fontSize: 17,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  exitText: {
    color: '#FF5A5A',
  },
  arrow: {
    fontSize: 24,
    color: '#AEB6BF',
    fontWeight: 'bold',
  },
});