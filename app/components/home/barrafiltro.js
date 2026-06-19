
import React, { useState } from 'react';
import { StyleSheet, Text, View, FlatList, Image, TouchableOpacity, ScrollView } from 'react-native';

import MaterialIcons from '@expo/vector-icons/MaterialIcons';


export default 
function BarraFiltros({ paises, selecionado, aoSelecionar }) {



  return (
 <View style={styles.menuContainer}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {paises.map((pais) => {
          const ativo = selecionado === pais;

          return (
            <TouchableOpacity
              key={pais}
              style={[styles.botao, ativo && styles.botaoAtivo]}
              onPress={() => aoSelecionar(pais)}
              activeOpacity={0.7}
            >
              <Text style={[styles.textoBotao, ativo && styles.textoBotaoAtivo]}>
                {pais}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}


const styles = StyleSheet.create({

  menuContainer: {
    marginBottom: 15,
    height: 46,
    paddingLeft: 20,
  },
  botao: {
    backgroundColor: '#006A4E',
    paddingHorizontal: 20,
    borderRadius: 20,
    marginRight: 10,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#1F356C',
    height: 40,
  },
  botaoAtivo: {
    backgroundColor: '#111C3A',
    borderColor: '#00B454',
  },
  textoBotao: {
    color: '#8A9BB4',
    fontWeight: '600',
    fontSize: 14,
  },
  textoBotaoAtivo: {
    color: '#FFF',
    fontWeight: 'bold',
  },


});

