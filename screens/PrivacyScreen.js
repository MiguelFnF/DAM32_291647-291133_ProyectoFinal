import React from 'react';
import { View, Text, Image, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import styles from '../styles';

export default function PrivacyScreen({ setScreen, darkMode }) {
  const textColor = darkMode ? '#fff' : '#12324A';
  const bgColor = darkMode ? '#2a2a2a' : '#EAF4FF';
  const pageBg = darkMode ? '#1a1a1a' : '#F6F8FB';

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
          Política de Privacidad
        </Text>

        <View style={[{ backgroundColor: bgColor, padding: 16, borderRadius: 12, marginBottom: 12 }]}>
          <Text style={[{ color: textColor, lineHeight: 22, fontSize: 14 }]}>
            Tus datos están protegidos y encriptados. No compartimos información personal con terceros. Todas las traducciones se procesan localmente en tu dispositivo.
          </Text>
        </View>

        <View style={[{ backgroundColor: bgColor, padding: 16, borderRadius: 12, marginBottom: 12 }]}>
          <Text style={[{ color: textColor, fontWeight: '700', marginBottom: 8 }]}>
            Datos que recopilamos:
          </Text>
          <Text style={[{ color: textColor, lineHeight: 20, fontSize: 12 }]}>
            • Nombre y correo electrónico{'\n'}
            • Historial de búsqueda (almacenado localmente){'\n'}
            • Preferencias de configuración (modo oscuro, notificaciones)
          </Text>
        </View>

        <View style={[{ backgroundColor: bgColor, padding: 16, borderRadius: 12 }]}>
          <Text style={[{ color: textColor, fontWeight: '700', marginBottom: 8 }]}>
            Cómo usamos tus datos:
          </Text>
          <Text style={[{ color: textColor, lineHeight: 20, fontSize: 12 }]}>
            • Mejorar la experiencia del usuario{'\n'}
            • Procesar traducciones en tiempo real{'\n'}
            • Mantener la seguridad de la aplicación
          </Text>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </>
  );
}