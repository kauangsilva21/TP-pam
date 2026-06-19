import { StyleSheet, Text, View, FlatList, Alert } from 'react-native';
import React, { useState, useEffect } from 'react';

import { concursos } from '../concursos/concursos';
import BarraFiltros from '../components/home/barrafiltro';
import CardConcurso from '../components/home/cardConcurso';
import { FavoritarConcurso } from '../services/api/api-favoritar';
import { CarregarFavoritos } from '../services/api/api-carregarfavoritos';

export default function Home({ route }) {
  const nome = route?.params?.nome ?? 'Visitante';
  const usuario_id = route?.params?.usuario_id;
  
  
  const [estadoSelecionado, setEstadoSelecionado] = useState('Todos');
  const [favoritos, setFavoritos] = useState([]);

  // Favoritar/desfavoritar concurso
  async function alternarFavorito(concurso_id) {
    try {
      const data = await FavoritarConcurso(usuario_id, concurso_id);

      if (data.sucesso === true) {
        if (data.favoritado === true) {
          setFavoritos((atual) => [...atual, concurso_id]);
        } else {
          setFavoritos((atual) =>
            atual.filter((id) => id !== concurso_id)
          );
        }
      } else {
        Alert.alert('Erro', data.mensagem || 'Erro ao favoritar.');
      }
    } catch (error) {
      Alert.alert('Erro', 'Erro de conexão com a API');
    }
  }

  useEffect(() => {
    carregarFavoritos();
  }, []);

  // Carregar concursos favoritos
  async function carregarFavoritos() {
    try {
      const data = await CarregarFavoritos(usuario_id);
      if (data.sucesso) {
        setFavoritos(data.favoritos);
      }
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível carregar os favoritos');
    }
  }

  // Mapeamento de Filtros (Substituindo os países pelos Estados/UFs dos concursos)
  const listaEstados = [
    'Favoritos',
    'Todos',
    ...new Set(concursos.map((c) => c.estado)), // j.pais alterado para c.estado
  ];

  function lidarComFiltro(filtro) {
    setEstadoSelecionado(filtro);
  }

  let concursosFiltrados = concursos;

  if (estadoSelecionado === 'Favoritos') {
    concursosFiltrados = concursos.filter((concurso) =>
      favoritos.includes(concurso.id)
    );
  } 
  else if (estadoSelecionado !== 'Todos') {
    concursosFiltrados = concursos.filter(
      (concurso) => concurso.estado === estadoSelecionado
    );
  }

  // O que será exibido na tela
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.boasVindas}>Bem-vindo,</Text>
        <Text style={styles.nomeUsuario}>{nome}</Text>
      </View>

      {/* A barra de filtros agora exibe os Estados/Status disponíveis */}
      <BarraFiltros
        paises={listaEstados} 
        selecionado={estadoSelecionado}
        aoSelecionar={lidarComFiltro}
      />

      <FlatList
        data={concursosFiltrados}
        keyExtractor={(item, index) => String(item.id ?? index)}
        renderItem={({ item }) => (
          <CardConcurso
            item={item}
            favoritos={favoritos}
            alternarFavorito={alternarFavorito}
          />
        )}
        contentContainerStyle={styles.listaConteudo}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <Text style={styles.listaVazia}>
            Nenhum concurso encontrado.
          </Text>
        }
      />
    </View>
  );
}

// Estilo tático/militar (mantido da etapa anterior)
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
    backgroundColor: '#1C2833', 
  },
  header: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  boasVindas: {
    color: '#AEB6BF', 
    fontSize: 16,
  },
  nomeUsuario: {
    color: '#FFFFFF', 
    fontSize: 28,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  listaConteudo: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  listaVazia: {
    color: '#AEB6BF', 
    textAlign: 'center',
    marginTop: 40,
    fontSize: 16,
  },
});