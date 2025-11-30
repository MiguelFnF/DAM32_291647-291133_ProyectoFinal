import React, { useState, useEffect } from 'react';
import { View, StatusBar } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import styles from './styles';
import LoginScreen from './screens/LoginScreen';
import HomeScreen from './screens/HomeScreen';
import DictionaryScreen from './screens/DictionaryScreen';
import InverseScreen from './screens/InverseScreen';
import SavedScreen from './screens/SavedScreen';
import ProfileScreen from './screens/ProfileScreen';
import PrivacyScreen from './screens/PrivacyScreen';
import HelpSupportScreen from './screens/HelpSupportScreen';
import RealtimeScreen from './screens/RealtimeScreen';
import TabBar from './components/TabBar';

const STORAGE_KEYS = {
  USER_DATA: 'userData_v1',
  DARK_MODE: 'darkMode_v1',
};

export default function App() {
  const [screen, setScreen] = useState(null);
  const [user, setUser] = useState(null);
  const [darkMode, setDarkModeState] = useState(false);

  const [search, setSearch] = useState('');
  const [history, setHistory] = useState(['Saludos', 'Hola', 'Quieres comer']);
  const [inverseText, setInverseText] = useState('Hola');
  const [saved, setSaved] = useState(['Hola', 'Adios']);
  const [notifications, setNotifications] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const [userData, savedDarkMode] = await Promise.all([
          AsyncStorage.getItem(STORAGE_KEYS.USER_DATA),
          AsyncStorage.getItem(STORAGE_KEYS.DARK_MODE),
        ]);

        if (userData) {
          setUser(JSON.parse(userData));
          setScreen('home');
        } else {
          setScreen('login');
        }

        if (savedDarkMode) {
          setDarkModeState(JSON.parse(savedDarkMode));
        }
      } catch (err) {
        console.error('Error loading data:', err);
        setScreen('login');
      }
    }
    loadData();
  }, []);

  function removeHistoryItem(index) {
    setHistory((prev) => prev.filter((_, i) => i !== index));
  }

  function removeSavedItem(index) {
    setSaved((prev) => prev.filter((_, i) => i !== index));
  }

  async function handleLogout() {
    try {
      await AsyncStorage.removeItem(STORAGE_KEYS.USER_DATA);
      setUser(null);
      setScreen('login');
    } catch (err) {
      console.error('Error logging out:', err);
    }
  }

  async function handleGoogleLogin(userData) {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.USER_DATA, JSON.stringify(userData));
      setUser(userData);
      setScreen('home');
    } catch (err) {
      console.error('Error saving user:', err);
    }
  }

  async function changeDarkMode(value) {
    try {
      setDarkModeState(value);
      await AsyncStorage.setItem(STORAGE_KEYS.DARK_MODE, JSON.stringify(value));
    } catch (err) {
      console.error('Error changing dark mode:', err);
    }
  }

  if (screen === null) {
    return (
      <View style={[styles.screen, darkMode && { backgroundColor: '#1a1a1a' }]}>
        <StatusBar style={darkMode ? 'light' : 'auto'} />
      </View>
    );
  }

  if (screen === 'login') {
    return (
      <View style={[styles.screen, darkMode && { backgroundColor: '#1a1a1a' }]}>
        <LoginScreen setScreen={setScreen} onLoginSuccess={handleGoogleLogin} />
        <StatusBar style={darkMode ? 'light' : 'auto'} />
      </View>
    );
  }

  if (screen === 'privacy') {
    return (
      <View style={[styles.screen, darkMode && { backgroundColor: '#1a1a1a' }]}>
        <PrivacyScreen setScreen={setScreen} darkMode={darkMode} />
        <TabBar screen={screen} setScreen={setScreen} darkMode={darkMode} />
        <StatusBar style={darkMode ? 'light' : 'auto'} />
      </View>
    );
  }

  if (screen === 'helpSupport') {
    return (
      <View style={[styles.screen, darkMode && { backgroundColor: '#1a1a1a' }]}>
        <HelpSupportScreen setScreen={setScreen} darkMode={darkMode} />
        <TabBar screen={screen} setScreen={setScreen} darkMode={darkMode} />
        <StatusBar style={darkMode ? 'light' : 'auto'} />
      </View>
    );
  }

  let ScreenComponent = null;
  switch (screen) {
    case 'dictionary':
      ScreenComponent = (
        <DictionaryScreen
          setScreen={setScreen}
          search={search}
          setSearch={setSearch}
          history={history}
          removeHistoryItem={removeHistoryItem}
          darkMode={darkMode}
        />
      );
      break;
    case 'inverse':
      ScreenComponent = (
        <InverseScreen
          setScreen={setScreen}
          inverseText={inverseText}
          setInverseText={setInverseText}
          darkMode={darkMode}
        />
      );
      break;
    case 'saved':
      ScreenComponent = (
        <SavedScreen
          setScreen={setScreen}
          saved={saved}
          removeSavedItem={removeSavedItem}
          darkMode={darkMode}
        />
      );
      break;
    case 'profile':
      ScreenComponent = (
        <ProfileScreen
          setScreen={setScreen}
          darkMode={darkMode}
          changeDarkMode={changeDarkMode}
          notifications={notifications}
          setNotifications={setNotifications}
          handleLogout={handleLogout}
          user={user}
        />
      );
      break;
    case 'realtime':
      ScreenComponent = <RealtimeScreen setScreen={setScreen} darkMode={darkMode} />;
      break;
    default:
      ScreenComponent = <HomeScreen setScreen={setScreen} darkMode={darkMode} />;
  }

  return (
    <View style={[styles.screen, darkMode && { backgroundColor: '#1a1a1a' }]}>
      {ScreenComponent}
      <TabBar screen={screen} setScreen={setScreen} darkMode={darkMode} />
      <StatusBar style={darkMode ? 'light' : 'auto'} />
    </View>
  );
}