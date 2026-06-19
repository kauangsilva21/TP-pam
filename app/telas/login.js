import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View, Alert } from 'react-native';
import { useState } from 'react';

import { FazerLogin } from '../services/api/api-login';
import Campoinput from '../components/campoinput';
import Camposenha from '../components/inputSenha';
import Botaoentrar from '../components/botaoEntrar';
import Botaolink from '../components/botaoLink';

export default function Login({ navigation }) {
  const [email, setEmail] = useState('');
  const [senhaDigitada, setSenha] = useState('');

  //funçao paraenviar dados para api e verificar se fez o login correto ou nao
  async function fazerLogin() {
    if (email.trim() === '' || senhaDigitada.trim() === '') {
      Alert.alert('Erro', 'Preencha email e senha');
      return;
    }

    try {
      const data = await FazerLogin({
        email: email,
        senhaDigitada: senhaDigitada,
      });

      if (data.sucesso === true) {
        Alert.alert('Sucesso', data.mensagem || 'Login realizado');
        navigation.navigate('Home', {
          screen: 'Home',
          params: {
            nome: data.usuario.nome,
            usuario_id: data.usuario.id,
          },
        });
      } else {
        Alert.alert('Erro', data.mensagem || 'E-mail ou senha incorretos.');
      }
    } catch (error) {
      Alert.alert('Erro', 'Erro de conexão com a API');
    }
  }

  
  return (
    <View style={styles.container}>

      <Campoinput
        label="Email:"
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
      />

      <Camposenha
        label="Senha:"
        placeholder="Senha"
        value={senhaDigitada}
        onChangeText={setSenha}
      />

      <Botaoentrar onPress={fazerLogin} texto="Entrar" />

      <Botaolink navigation={navigation} />

      {/* Alterado para combinar com o fundo escuro do novo tema */}
      <StatusBar
        backgroundColor="#1C2833"
        barStyle="light-content"
        translucent={false}
      />
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1C2833', 
    alignItems: 'center',
    justifyContent: 'center',
  },
});