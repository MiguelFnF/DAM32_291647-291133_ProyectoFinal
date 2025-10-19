import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import styles from '../styles';

export default function RealtimeScreen({ setScreen }) {
  return (
    <>
      <View style={styles.header}>
        <Image source={require('../assets/logo.png')} style={styles.logoImage} resizeMode="contain" />
      </View>

      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ color: '#12324A' }}>Pantalla cámara (implementada previamente)</Text>
        <TouchableOpacity style={{ marginTop: 12 }} onPress={() => setScreen('home')}>
          <Text style={{ color: '#2B7ED1' }}>Volver</Text>
        </TouchableOpacity>
      </View>
    </>
  );
}