import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View ,Alert} from 'react-native';
import { TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Fazercadastro } from '../services/api/api-cadastro';
import  Campoinput  from '../components/campoinput';
import  Camposenha  from '../components/inputSenha';
import  Botaoentrar  from '../components/botaoEntrar';


export default function Cadastrar({navigation}) {

   const [nome, setnome] = useState('');
   const [email, setemail] = useState('');
   const [senhaDigitada, setsenhaDigitada] = useState('');
   const [comfirmarsenha, setcomfirmarsenha] = useState('');

async function fazercadastro() {
  if (email.trim() === '' || senhaDigitada.trim() === ''|| nome.trim() === '' || comfirmarsenha.trim() === '') {
    Alert.alert('Erro', 'Preencha Com Dados Validos');
    return;
  }

  try {
  const data = await Fazercadastro({email:email,senhaDigitada:senhaDigitada,nome:nome,comfirmarsenha:comfirmarsenha});

if (data.sucesso === true) {
  Alert.alert('Sucesso', data.mensagem || 'Cadastro realizado');
 navigation.navigate('Login') 
} else {
  Alert.alert('Erro', data.mensagem || 'E-mail ou senha incorretos.');
}

  }
  catch (error) {

 Alert.alert('Erro real', error.message);
}
  }

  return (
    
    <View style={styles.container}>
 <Text style={styles.cadastrotext}>Cadastro</Text>
      <Campoinput
  label="Nome:"
  placeholder="Nome"
  value={nome}
  onChangeText={setnome}
/>

<Campoinput
  label="Email:"
  placeholder="Email"
  value={email}
  onChangeText={setemail}
  keyboardType="email-address"
  autoCapitalize="none"
  autoCorrect={false}
/>



        <Camposenha
  label="Senha:"
  placeholder="Senha"
  value={senhaDigitada}
  onChangeText={setsenhaDigitada}
/>
     
   


        <Camposenha
  label="Confirmar Senha:"
  placeholder="Confirmar Senha"
  value={comfirmarsenha}
  onChangeText={setcomfirmarsenha}
/>

     

  <Botaoentrar onPress={fazercadastro} texto="Cadastrar"/>
            
        
         <View style={styles.links} >
     
               <TouchableOpacity   style={styles.botaolink}   onPress={() => navigation.navigate('Login')} ><Text style={styles.textlink}>Já Tem conta?</Text>
               <Text style={styles.textsuperlink}> Faça o Login</Text></TouchableOpacity>
              </View>
<StatusBar
        backgroundColor="#006A4E"  
        barStyle="light-content" 
        translucent={false}   
      />
    </View>



  );


}



const styles = StyleSheet.create({
  
    links:{
      marginTop: 20,
      right: 30,
    },
    botaolink:{ 
      alignItems: 'center',
      marginLeft: 50,
      flexDirection: 'row',
      marginTop: 60,
    },

    textlink:{
      color: '#fff',
      fontSize: 20,
    },
    textsuperlink:{
      color: '#FFDF00',
      fontSize: 20,
      fontWeight: 'bold',
    },

    cadastrotext:{
      color:"#FFDF00",
      fontSize:40,
      fontWeight: 'bold',
      marginBottom: 20,
    },


  container: {
    flex: 1,
    backgroundColor: '#1C2833', 
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop:80,
  },
  

});