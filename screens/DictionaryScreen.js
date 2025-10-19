import React from 'react';
import { View, Text, TouchableOpacity, Image, TextInput, ScrollView } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import styles from '../styles';

export default function DictionaryScreen({ setScreen, search, setSearch, history, removeHistoryItem }) {
  return (
    <>
      <View style={styles.header}>
        <Image source={require('../assets/logo.png')} style={styles.logoImage} resizeMode="contain" />
      </View>

      <ScrollView contentContainerStyle={styles.dictionaryContent}>
        <Text style={styles.dictionaryTitle}>Diccionario de señas</Text>

        <View style={styles.searchContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="Saludos"
            placeholderTextColor="#9BA7B6"
            value={search}
            onChangeText={setSearch}
          />
          <TouchableOpacity style={styles.searchButton}>
            <Ionicons name="search" size={18} color="#12324A" />
          </TouchableOpacity>
        </View>

        <Text style={styles.historyTitle}>Historial de búsqueda</Text>

        {history.map((item, idx) => (
          <View key={idx} style={styles.historyRow}>
            <TouchableOpacity style={styles.historyLeft}>
              <MaterialCommunityIcons name="rotate-left" size={20} color="#12324A" />
            </TouchableOpacity>

            <Text style={styles.historyText}>{item}</Text>

            <TouchableOpacity style={styles.deleteButton} onPress={() => removeHistoryItem(idx)}>
              <Ionicons name="close" size={20} color="#12324A" />
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>
    </>
  );
}