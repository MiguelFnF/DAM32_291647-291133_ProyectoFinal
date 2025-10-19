import React from 'react';
import { View, Text, TouchableOpacity, Image, ScrollView, Switch } from 'react-native';
import { Entypo, Ionicons, MaterialCommunityIcons, FontAwesome5 } from '@expo/vector-icons';
import styles from '../styles';

export default function ProfileScreen({
  setScreen,
  darkMode,
  setDarkMode,
  notifications,
  setNotifications,
  handleLogout,
}) {
  return (
    <>
      <View style={styles.header}>
        <Image source={require('../assets/logo.png')} style={styles.logoImage} resizeMode="contain" />
      </View>

      <ScrollView contentContainerStyle={styles.profileContent}>
        <Image source={{ uri: 'https://randomuser.me/api/portraits/men/75.jpg' }} style={styles.avatar} />

        <Text style={styles.emailText}>miguelfuentes@example.com</Text>

        <TouchableOpacity style={styles.editProfileBtn}>
          <Text style={styles.editProfileText}>Editar Perfil</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.settingRow}>
          <View style={styles.rowLeft}>
            <Entypo name="globe" size={20} color="#12324A" />
            <Text style={styles.rowText}>Idioma</Text>
          </View>
          <View style={styles.rowRight}>
            <Text style={styles.rowSubText}>Español</Text>
            <Ionicons name="chevron-forward" size={18} color="#9B9B9B" />
          </View>
        </TouchableOpacity>

        <View style={styles.settingRow}>
          <View style={styles.rowLeft}>
            <Ionicons name="moon" size={20} color="#12324A" />
            <Text style={styles.rowText}>Modo Oscuro</Text>
          </View>
          <View style={styles.rowRight}>
            <Switch value={darkMode} onValueChange={setDarkMode} />
          </View>
        </View>

        <View style={styles.settingRow}>
          <View style={styles.rowLeft}>
            <Ionicons name="notifications-outline" size={20} color="#12324A" />
            <Text style={styles.rowText}>Notificaciones</Text>
          </View>
          <View style={styles.rowRight}>
            <Switch value={notifications} onValueChange={setNotifications} />
          </View>
        </View>

        <TouchableOpacity style={styles.settingRow}>
          <View style={styles.rowLeft}>
            <MaterialCommunityIcons name="lock-outline" size={20} color="#12324A" />
            <Text style={styles.rowText}>Privacidad</Text>
          </View>
          <View style={styles.rowRight}>
            <Ionicons name="chevron-forward" size={18} color="#9B9B9B" />
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.settingRow}>
          <View style={styles.rowLeft}>
            <MaterialCommunityIcons name="help-circle-outline" size={20} color="#12324A" />
            <Text style={styles.rowText}>Ayuda y Soporte</Text>
          </View>
          <View style={styles.rowRight}>
            <Ionicons name="chevron-forward" size={18} color="#9B9B9B" />
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
          <Text style={styles.logoutText}>Cerrar Sesión</Text>
        </TouchableOpacity>
      </ScrollView>
    </>
  );
}