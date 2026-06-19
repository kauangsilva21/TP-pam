 import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';


export default function Botaoentrar({ onPress,texto }) {
  return (
  <View >
    
       <TouchableOpacity  style={styles.buttonentrar}    onPress={onPress} >
        <Text style={styles.text}     >{texto}</Text>
         </TouchableOpacity>
      </View>
  );
}


const styles = StyleSheet.create({
    text:{
    color:"#004385",
    fontWeight: 'bold',
    fontSize: 16,
  },

  buttonentrar:{
    width: 120,
    backgroundColor:"#FFDF00",
    height:50,
    borderRadius:10,
    marginTop:20,
    justifyContent:"center",
    alignItems:"center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
 

 
});