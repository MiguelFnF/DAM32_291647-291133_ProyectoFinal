import React, { useState } from 'react';
import { View, StatusBar } from 'react-native';
import styles from './styles';
import HomeScreen from './screens/HomeScreen';
import DictionaryScreen from './screens/DictionaryScreen';
import InverseScreen from './screens/InverseScreen';
import SavedScreen from './screens/SavedScreen';
import ProfileScreen from './screens/ProfileScreen';
import RealtimeScreen from './screens/RealtimeScreen';
import TabBar from './components/TabBar';

export default function App() {
  const [screen, setScreen] = useState('home'); // 'home' | 'dictionary' | 'inverse' | 'saved' | 'realtime' | 'profile'

  // shared state
  const [search, setSearch] = useState('');
  const [history, setHistory] = useState(['Saludos', 'Hola', 'Quieres comer']);
  const [inverseText, setInverseText] = useState('Hola');
  const [saved, setSaved] = useState(['Hola', 'Adios']);
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);

  function removeHistoryItem(index) {
    setHistory((prev) => prev.filter((_, i) => i !== index));
  }

  function removeSavedItem(index) {
    setSaved((prev) => prev.filter((_, i) => i !== index));
  }

  function handleLogout() {
    // simple logout: return to home (or implement persistence removal)
    setScreen('home');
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
        />
      );
      break;
    case 'inverse':
      ScreenComponent = (
        <InverseScreen
          setScreen={setScreen}
          inverseText={inverseText}
          setInverseText={setInverseText}
        />
      );
      break;
    case 'saved':
      ScreenComponent = (
        <SavedScreen
          setScreen={setScreen}
          saved={saved}
          removeSavedItem={removeSavedItem}
        />
      );
      break;
    case 'profile':
      ScreenComponent = (
        <ProfileScreen
          setScreen={setScreen}
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          notifications={notifications}
          setNotifications={setNotifications}
          handleLogout={handleLogout}
        />
      );
      break;
    case 'realtime':
      ScreenComponent = <RealtimeScreen setScreen={setScreen} />;
      break;
    default:
      ScreenComponent = <HomeScreen setScreen={setScreen} />;
  }

  return (
    <View style={styles.screen}>
      {ScreenComponent}
      <TabBar screen={screen} setScreen={setScreen} />
      <StatusBar style="auto" />
    </View>
  );
}