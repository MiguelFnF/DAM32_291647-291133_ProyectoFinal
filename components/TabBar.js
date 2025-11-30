import React from 'react';
import { View, TouchableOpacity, Text } from 'react-native';
import { Ionicons, Entypo, FontAwesome5 } from '@expo/vector-icons';
import styles from '../styles';

export default function TabBar({ screen, setScreen, darkMode }) {
  const bgColor = darkMode ? '#2a2a2a' : '#FFFFFF';
  const borderColor = darkMode ? '#3a3a3a' : '#E6EEF9';

  return (
    <View style={[styles.tabBar, { backgroundColor: bgColor, borderTopColor: borderColor }]}>
      <TouchableOpacity style={styles.tabItem} onPress={() => setScreen('home')}>
        <Ionicons name="home" size={24} color={screen === 'home' ? '#2B7ED1' : '#9B9B9B'} />
        <Text style={screen === 'home' ? styles.tabTextActive : styles.tabText}>Inicio</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.tabItem} onPress={() => setScreen('dictionary')}>
        <Entypo name="book" size={22} color={screen === 'dictionary' ? '#2B7ED1' : '#9B9B9B'} />
        <Text style={screen === 'dictionary' ? styles.tabTextActive : styles.tabText}>Diccionario</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.tabItem} onPress={() => setScreen('saved')}>
        <Ionicons name="bookmark" size={22} color={screen === 'saved' ? '#2B7ED1' : '#9B9B9B'} />
        <Text style={screen === 'saved' ? styles.tabTextActive : styles.tabText}>Guardado</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.tabItem} onPress={() => setScreen('profile')}>
        <FontAwesome5 name="user" size={20} color={screen === 'profile' ? '#2B7ED1' : '#9B9B9B'} />
        <Text style={screen === 'profile' ? styles.tabTextActive : styles.tabText}>Perfil</Text>
      </TouchableOpacity>
    </View>
  );
}