import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TouchableOpacity, 
  TextInput, 
  Image, 
  ScrollView,
  KeyboardAvoidingView,
  Platform 
} from 'react-native';

export default function EditarPerfil({ navigation }) {
  
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [image, setImage] = useState('https://www.pmpr.pr.gov.br/sites/default/arquivos_restritos/files/imagem/2021-03/60511ecedac2b-cabo_roberto_pereira_01.jpeg'); 

  const handleSave = () => {
    
    alert('Alterações salvas com sucesso!');
    navigation.goBack();
  };

  const pickImage = () => {
    
    alert('Abrir galeria de fotos');
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {/* Botão Voltar */}
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>← Voltar</Text>
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Editar Perfil</Text>

        {/* Seção da Foto */}
        <View style={styles.photoContainer}>
          <Image source={{ uri: image }} style={styles.profileImage} />
          <TouchableOpacity style={styles.changePhotoButton} onPress={pickImage}>
            <Text style={styles.changePhotoText}>Mudar Foto</Text>
          </TouchableOpacity>
        </View>

        {/* Formulário de Senha */}
        <View style={styles.form}>
          <Text style={styles.label}>Nova Senha</Text>
          <TextInput 
            style={styles.input}
            placeholder="Digite a nova senha"
            placeholderTextColor="#8A9BB4"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />

          <Text style={styles.label}>Confirmar Nova Senha</Text>
          <TextInput 
            style={styles.input}
            placeholder="Confirme a senha"
            placeholderTextColor="#8A9BB4"
            secureTextEntry
            value={confirmPassword}
            onChangeText={setConfirmPassword}
          />

          <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
            <Text style={styles.saveButtonText}>Salvar Alterações</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A1128',
  },
  scrollContainer: {
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  backButton: {
    marginBottom: 20,
  },
  backText: {
    color: '#8A9BB4',
    fontSize: 16,
    fontWeight: 'bold',
  },
  headerTitle: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#FFD700',
    marginBottom: 30,
  },
  photoContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  profileImage: {
    width: 150,
    height: 150,
    borderRadius: 75,
    borderWidth: 3,
    borderColor: '#FFD700',
    marginBottom: 15,
  },
  changePhotoButton: {
    backgroundColor: '#132247',
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#1F356C',
  },
  changePhotoText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  form: {
    width: '100%',
  },
  label: {
    color: '#FFD700',
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 8,
    marginLeft: 5,
  },
  input: {
    backgroundColor: '#132247',
    borderRadius: 15,
    padding: 15,
    color: '#FFFFFF',
    fontSize: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#1F356C',
  },
  saveButton: {
    backgroundColor: '#FFD700',
    borderRadius: 15,
    padding: 18,
    alignItems: 'center',
    marginTop: 10,
    shadowColor: '#FFD700',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8,
  },
  saveButtonText: {
    color: '#0A1128',
    fontSize: 18,
    fontWeight: 'bold',
  },
});