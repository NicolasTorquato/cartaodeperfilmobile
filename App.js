import React, { useState } from 'react';
import { View, Text, TextInput, Image, StyleSheet, TouchableOpacity, ImageBackground } from 'react-native';

export default function App() {
  const [formData, setFormData] = useState({
    name: '',
    title: '',
    bio: '',
    imageUrl: '',
    cardBackgroundUrl: '', // Novo campo para a URL do fundo do card
  });

  const handleChange = (name, value) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const clearForm = () => {
    setFormData({ name: '', title: '', bio: '', imageUrl: '', cardBackgroundUrl: '' });
  };

  return (
    <ImageBackground
      source={{ uri: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80' }}
      style={styles.background}
    >
      <View style={styles.container}>
        <View style={styles.formContainer}>
          <Text style={styles.title}>Crie seu Cartão de Perfil</Text>
          <TextInput
            style={styles.input}
            placeholder="Nome"
            value={formData.name}
            onChangeText={(text) => handleChange('name', text)}
          />
          <TextInput
            style={styles.input}
            placeholder="Cargo ou Título"
            value={formData.title}
            onChangeText={(text) => handleChange('title', text)}
          />
          <TextInput
            style={[styles.input, styles.textarea]}
            placeholder="Biografia"
            value={formData.bio}
            onChangeText={(text) => handleChange('bio', text)}
            multiline
            numberOfLines={3}
          />
          <TextInput
            style={styles.input}
            placeholder="URL da Imagem"
            value={formData.imageUrl}
            onChangeText={(text) => handleChange('imageUrl', text)}
          />
          <TextInput
            style={styles.input}
            placeholder="URL do Fundo do Card"
            value={formData.cardBackgroundUrl}
            onChangeText={(text) => handleChange('cardBackgroundUrl', text)}
          />
          <TouchableOpacity style={styles.button} onPress={clearForm}>
            <Text style={styles.buttonText}>Limpar Formulário</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.card}>
          <ImageBackground
            source={{ uri: formData.cardBackgroundUrl || 'https://img.freepik.com/fotos-gratis/fundo-texturizado-abstrato_1258-30506.jpg?semt=ais_hybrid&w=740&q=80' }}
            style={styles.cardBackground}
          >
            <Image
              source={{ uri: formData.imageUrl || 'https://via.placeholder.com/120' }}
              style={styles.profileImage}
            />
            <Text style={styles.name}>{formData.name || 'Seu Nome'}</Text>
            <Text style={styles.titleText}>{formData.title || 'Seu Cargo'}</Text>
            <Text style={styles.bio}>{formData.bio || 'Escreva algo sobre você...'}</Text>
          </ImageBackground>
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: '100%',
  },
  container: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  formContainer: {
    backgroundColor: 'rgba(255,255,255,0.95)',
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
    width: '100%',
    maxWidth: 300,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#4b5563',
  },
  input: {
    borderWidth: 2,
    borderColor: '#d1d5db',
    borderRadius: 8,
    padding: 10,
    marginBottom: 15,
    fontSize: 16,
  },
  textarea: {
    height: 80,
    textAlignVertical: 'top',
  },
  button: {
    backgroundColor: '#4b5563',
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  card: {
    width: '100%',
    maxWidth: 300,
    borderRadius: 15,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
  },
  cardBackground: {
    flex: 1,
    alignItems: 'center',
    padding: 20,
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 3,
    borderColor: '#6b7280',
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 15,
    color: '#8a97a9ff',
  },
  titleText: {
    fontSize: 16,
    color: '#898f9aff',
    marginVertical: 5,
  },
  bio: {
    fontSize: 14,
    color: '#788291ff',
    textAlign: 'center',
    marginTop: 10,
  },
});