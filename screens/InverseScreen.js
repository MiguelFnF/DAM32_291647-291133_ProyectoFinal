import React from 'react';
import { View, Text, TouchableOpacity, Image, TextInput, ScrollView } from 'react-native';
import { MaterialCommunityIcons, Ionicons, Entypo } from '@expo/vector-icons';
import styles from '../styles';

export default function InverseScreen({ setScreen, inverseText, setInverseText }) {
  return (
    <>
      <View style={styles.header}>
        <Image source={require('../assets/logo.png')} style={styles.logoImage} resizeMode="contain" />
      </View>

      <ScrollView contentContainerStyle={styles.inverseContent}>
        <Text style={styles.inverseTitle}>Traducción inversa</Text>

        <View style={styles.inverseInputContainer}>
          <TextInput
            style={styles.inverseInput}
            placeholder="Ingresa el texto a traducir"
            placeholderTextColor="#9BA7B6"
            value={inverseText}
            onChangeText={setInverseText}
          />
        </View>

        <Text style={styles.inverseResultLabel}>{inverseText}</Text>

        <View style={styles.inverseIconWrap}>
          <MaterialCommunityIcons name="hand-wave" size={140} color="#12324A" />
        </View>
      </ScrollView>
    </>
  );
}