import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { MaterialCommunityIcons, Entypo } from '@expo/vector-icons';
import styles from '../styles';

export default function HomeScreen({ setScreen, darkMode }) {
  return (
    <>
      <View style={styles.header}>
        <Image source={require('../assets/logo.png')} style={styles.logoLarge} resizeMode="contain" />
      </View>

      <View style={styles.homeContent}>
        <TouchableOpacity style={styles.homeCard} onPress={() => setScreen('realtime')}>
          <View style={styles.homeIconWrap}>
            <MaterialCommunityIcons name="hand-wave" size={56} color="#2B9BF0" />
          </View>
          <Text style={styles.homeCardTitle}>Traducción{'\n'}en tiempo real</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.homeCard} onPress={() => setScreen('inverse')}>
          <View style={styles.homeIconWrap}>
            <Entypo name="man" size={56} color="#2B9BF0" />
          </View>
          <Text style={styles.homeCardTitle}>Traducción{'\n'}inversa</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.homeCard} onPress={() => setScreen('dictionary')}>
          <View style={styles.homeIconWrap}>
            <Entypo name="book" size={56} color="#2B9BF0" />
          </View>
          <Text style={styles.homeCardTitle}>Diccionario{'\n'}de señas</Text>
        </TouchableOpacity>
      </View>
    </>
  );
}