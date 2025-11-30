import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  ScrollView,
  TextInput,
  Alert,
  ActivityIndicator,
} from 'react-native';
import styles from '../styles';

export default function LoginScreen({ onLoginSuccess }) {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);

  function handleLogin() {
    if (!email || !name) {
      Alert.alert('Error', 'Por favor completa todos los campos');
      return;
    }

    setLoading(true);
    // Simula una petición al servidor (reemplaza con tu API real)
    setTimeout(() => {
      const userData = {
        id: Math.random().toString(),
        name: name,
        email: email,
        picture: `https://i.pravatar.cc/150?u=${email}`,
      };
      onLoginSuccess(userData);
      setLoading(false);
    }, 1000);
  }

  return (
    <ScrollView
      contentContainerStyle={{
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 20,
      }}
    >
      <Image
        source={require('../assets/logo.png')}
        style={{ width: 300, height: 150, marginBottom: 30 }}
        resizeMode="contain"
      />

      <Text
        style={{
          color: '#12324A',
          fontSize: 24,
          fontWeight: '700',
          marginBottom: 8,
          textAlign: 'center',
        }}
      >
        Bienvenido a Singbridge
      </Text>

      <Text
        style={{
          color: '#6A7B8B',
          fontSize: 14,
          marginBottom: 30,
          textAlign: 'center',
        }}
      >
        Traduzca en tiempo real la lengua de señas a texto o voz, o viceversa
      </Text>

      <TextInput
        placeholder="Nombre completo"
        placeholderTextColor="#9BA7B6"
        value={name}
        onChangeText={setName}
        style={{
          width: '90%',
          height: 48,
          borderRadius: 24,
          backgroundColor: '#EAF4FF',
          paddingHorizontal: 16,
          marginBottom: 12,
          color: '#12324A',
        }}
      />

      <TextInput
        placeholder="Correo Electrónico"
        placeholderTextColor="#9BA7B6"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        style={{
          width: '90%',
          height: 48,
          borderRadius: 24,
          backgroundColor: '#EAF4FF',
          paddingHorizontal: 16,
          marginBottom: 24,
          color: '#12324A',
        }}
      />

      <TouchableOpacity
        disabled={loading}
        onPress={handleLogin}
        style={{
          width: '90%',
          backgroundColor: loading ? '#ccc' : '#2B9BF0',
          paddingVertical: 14,
          borderRadius: 10,
          alignItems: 'center',
          flexDirection: 'row',
          justifyContent: 'center',
        }}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={{ color: '#fff', fontSize: 16, fontWeight: '700' }}>
            Iniciar Sesión
          </Text>
        )}
      </TouchableOpacity>

      <Text
        style={{
          color: '#6A7B8B',
          marginTop: 20,
          textAlign: 'center',
          fontSize: 12,
        }}
      >
        Al continuar, aceptas nuestros términos de servicio
      </Text>
    </ScrollView>
  );
}