import React from 'react';
import { View, Text, TouchableOpacity, Image, ScrollView, Switch } from 'react-native';
import { Entypo, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import styles from '../styles';

export default function ProfileScreen({
  setScreen,
  darkMode,
  changeDarkMode,
  notifications,
  setNotifications,
  handleLogout,
  user,
}) {
  const textColor = darkMode ? '#fff' : '#12324A';
  const bgColor = darkMode ? '#2a2a2a' : '#fff';
  const borderColor = darkMode ? '#3a3a3a' : '#E6EEF9';

  return (
    <>
      <View style={styles.header}>
        <Image source={require('../assets/logo.png')} style={styles.logoImage} resizeMode="contain" />
      </View>

      <ScrollView contentContainerStyle={[styles.profileContent, darkMode && { backgroundColor: '#1a1a1a' }]}>
        {user?.picture && <Image source={{ uri: user.picture }} style={styles.avatar} />}

        {user?.name && (
          <Text style={{ color: textColor, fontSize: 18, fontWeight: '700', marginBottom: 4 }}>
            {user.name}
          </Text>
        )}

        <Text style={[styles.emailText, { color: textColor }]}>
          {user?.email || 'correo@example.com'}
        </Text>

        <TouchableOpacity style={[styles.editProfileBtn, { backgroundColor: darkMode ? '#3a3a3a' : '#EAF4FF' }]}>
          <Text style={styles.editProfileText}>Editar Perfil</Text>
        </TouchableOpacity>

        {/* Modo Oscuro */}
        <View
          style={[
            styles.settingRow,
            { backgroundColor: bgColor, borderColor: borderColor },
          ]}
        >
          <View style={styles.rowLeft}>
            <Ionicons name="moon" size={20} color="#12324A" />
            <Text style={[styles.rowText, { color: textColor }]}>Modo Oscuro</Text>
          </View>
          <View style={styles.rowRight}>
            <Switch value={darkMode} onValueChange={changeDarkMode} />
          </View>
        </View>

        {/* Notificaciones */}
        <View
          style={[
            styles.settingRow,
            { backgroundColor: bgColor, borderColor: borderColor },
          ]}
        >
          <View style={styles.rowLeft}>
            <Ionicons name="notifications-outline" size={20} color="#12324A" />
            <Text style={[styles.rowText, { color: textColor }]}>Notificaciones</Text>
          </View>
          <View style={styles.rowRight}>
            <Switch value={notifications} onValueChange={setNotifications} />
          </View>
        </View>

        {/* Privacidad */}
        <TouchableOpacity
          style={[
            styles.settingRow,
            { backgroundColor: bgColor, borderColor: borderColor },
          ]}
          onPress={() => setScreen('privacy')}
        >
          <View style={styles.rowLeft}>
            <MaterialCommunityIcons name="lock-outline" size={20} color="#12324A" />
            <Text style={[styles.rowText, { color: textColor }]}>Privacidad</Text>
          </View>
          <View style={styles.rowRight}>
            <Ionicons name="chevron-forward" size={18} color="#9B9B9B" />
          </View>
        </TouchableOpacity>

        {/* Ayuda y Soporte */}
        <TouchableOpacity
          style={[
            styles.settingRow,
            { backgroundColor: bgColor, borderColor: borderColor },
          ]}
          onPress={() => setScreen('helpSupport')}
        >
          <View style={styles.rowLeft}>
            <MaterialCommunityIcons name="help-circle-outline" size={20} color="#12324A" />
            <Text style={[styles.rowText, { color: textColor }]}>Ayuda y Soporte</Text>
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