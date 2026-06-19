


         import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Botaolink({ navigation }) {
  return (
 <View style={styles.links} >

          <TouchableOpacity style={styles.botaolinksenha}onPress={() => navigation.navigate('senha')}><Text style={styles.textlink}>Esqueceu a Senha?</Text></TouchableOpacity>

          <TouchableOpacity style={styles.botaolink} onPress={() => navigation.navigate('Cadastro')} ><Text style={styles.textlink}>Não tem Conta?</Text>
          <Text style={styles.textsuperlink}>Cadastre-se</Text></TouchableOpacity>
         </View>
  );
}


const styles = StyleSheet.create({
  botaolinksenha:{left:30,marginTop:10,},
    links:{
        marginTop:20,
        right:30,


    },
    botaolink:{ flexDirection:'row',left:0,right:10,  marginTop:"50%",position:'absolute',},
    textlink:{
  color:"#ccc",
  fontSize:18,

    },
    textsuperlink:{
    color:"#FFDF00",
    fontSize:19,
    marginLeft:4,
    fontWeight:'bold',

  },
 
});