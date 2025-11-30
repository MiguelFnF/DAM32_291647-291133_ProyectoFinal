import React from 'react';
import { View, Text, Image, ScrollView, TouchableOpacity, Linking } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import styles from '../styles';

export default function HelpSupportScreen({ setScreen, darkMode }) {
  const textColor = darkMode ? '#fff' : '#12324A';
  const bgColor = darkMode ? '#2a2a2a' : '#EAF4FF';
  const pageBg = darkMode ? '#1a1a1a' : '#F6F8FB';

  const handleEmail = () => {
    Linking.openURL('mailto:soporte@singbridge.com');
  };

  return (
    <>
      <View style={[styles.header, { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }]}>
        <Image source={require('../assets/logo.png')} style={styles.logoImage} resizeMode="contain" />
        <TouchableOpacity onPress={() => setScreen('profile')}>
          <Ionicons name="close" size={24} color={textColor} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={[styles.profileContent, { backgroundColor: pageBg }]}>
        <Text style={[{ fontSize: 22, fontWeight: '700', marginBottom: 16, color: textColor }]}>
          Ayuda y Soporte
        </Text>

        <View style={[{ backgroundColor: bgColor, padding: 16, borderRadius: 12, marginBottom: 12 }]}>
          <Text style={[{ color: textColor, fontWeight: '700', marginBottom: 8 }]}>Preguntas Frecuentes</Text>
          <Text style={[{ color: textColor, lineHeight: 20, fontSize: 12 }]}>
            ¿Cómo funciona la traducción en tiempo real?{'\n'}
            La app captura gestos en lenguaje de señas a través de la cámara y los traduce a texto en tiempo real.
            {'\n\n'}
            ¿Necesito conexión a internet?{'\n'}
            Algunos modelos funcionan sin internet, pero la mejor precisión requiere conexión.
            {'\n\n'}
            ¿Es segura mi información?{'\n'}
            Sí, todos los datos se encriptan y se procesan de forma segura.
          </Text>
        </View>

        <View style={[{ backgroundColor: bgColor, padding: 16, borderRadius: 12, marginBottom: 12 }]}>
          <Text style={[{ color: textColor, fontWeight: '700', marginBottom: 8 }]}>Contáctanos</Text>
          <TouchableOpacity onPress={handleEmail} style={{ flexDirection: 'row', alignItems: 'center', marginTop: 8 }}>
            <MaterialCommunityIcons name="email" size={20} color="#2B7ED1" />
            <Text style={[{ color: '#2B7ED1', marginLeft: 8, fontWeight: '700' }]}>soporte@singbridge.com</Text>
          </TouchableOpacity>
        </View>

        <View style={[{ backgroundColor: bgColor, padding: 16, borderRadius: 12 }]}>
          <Text style={[{ color: textColor, lineHeight: 20, fontSize: 12 }]}>
            Para soporte técnico, envíanos un email o revisa la documentación del proyecto.
          </Text>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </>
  );
}