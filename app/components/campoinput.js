import { StyleSheet, Text, TextInput, View } from 'react-native';

export default function CampoInput({ label, placeholder, value, onChangeText,keyboardType = 'default',autoCapitalize = 'sentences',autoCorrect = true }) {
  return (
  <View >
      <Text style={styles.label}>{label}</Text>
      <View style={styles.tee}>
        <TextInput
          style={styles.aa}
          fontSize={20}
          placeholder={placeholder}
          value={value}
          onChangeText={onChangeText}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          autoCorrect={autoCorrect}
        />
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