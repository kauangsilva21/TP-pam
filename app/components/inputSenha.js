import { StyleSheet, Text, TextInput, View,TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
export default function Inputsenha({ label, placeholder, value, onChangeText }) {
  
  const [senha, setsenha] = useState(true);
  const [mostrarSenha, setMostrarSenha] = useState(true);
  return (
  <View >
      <Text style={styles.label} >{label}</Text>
           <View style={styles.tee}>
        <TextInput keyboardShouldPersistTaps="handled" fontSize={20} style={styles.aa} placeholder={placeholder} secureTextEntry={senha}  value={value}
  onChangeText={onChangeText} />
        <TouchableOpacity style={styles.button} onPress={() => setsenha(!senha)}>
         <Ionicons color='#004385' size={26} name={senha ? "eye" : "eye-off"} /></TouchableOpacity>
      </View>
      </View>
  );
}


const styles = StyleSheet.create({
  label:{
    color: '#fff',
    marginBottom: 8,         
    fontSize:17,
    fontWeight: '600',
    width: '80%',
  },
  tee: { 
    flexDirection:'row',
    backgroundColor:'#fff',
    borderRadius:10,
    alignItems:'center',
    width:'80%',
    height:50,
    marginBottom:20,
    borderWidth: 2,
    borderColor: '#FFDF00',
   },
  aa: {
    backgroundColor: '#fff',
    flex:1,
    paddingHorizontal:10,
    borderRadius:10,
    color: '#000',
  },
 
});