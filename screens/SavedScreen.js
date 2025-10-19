import React from 'react';
import { View, Text, TouchableOpacity, Image, ScrollView } from 'react-native';
import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';
import styles from '../styles';

export default function SavedScreen({ setScreen, saved, removeSavedItem }) {
  return (
    <>
      <View style={styles.header}>
        <Image source={require('../assets/logo.png')} style={styles.logoImage} resizeMode="contain" />
      </View>

      <ScrollView contentContainerStyle={styles.savedContent}>
        <Text style={styles.savedTitle}>Guardados</Text>

        <View style={styles.savedGrid}>
          {saved.length === 0 && <Text style={{ color: '#12324A' }}>No hay elementos guardados.</Text>}

          {saved.map((item, idx) => (
            <View key={idx} style={styles.savedItem}>
              <Text style={styles.savedItemTitle}>{item}</Text>

              <MaterialCommunityIcons name="hand-wave" size={100} color="#12324A" style={styles.savedHandIcon} />

              <TouchableOpacity style={styles.deleteSavedBtn} onPress={() => removeSavedItem(idx)}>
                <Text style={styles.deleteSavedText}>Eliminar</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      </ScrollView>
    </>
  );
}