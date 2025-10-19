import { StyleSheet, Platform } from 'react-native';

export default StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F6F8FB',
    paddingTop: 56,
    paddingHorizontal: 20,
    paddingBottom: 100, // espacio para la tabBar posicionada absolute
  },

  header: {
    marginBottom: 6,
    alignItems: 'flex-start',
  },
  logoImage: {
    width: 120,
    height: 44,
    marginTop: 4,
  },
  // logo un poco más grande en home
  logoLarge: {
    width: 180,
    height: 60,
    marginTop: 6,
  },

  // Nuevo diseño home
  homeContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 14,
  },
  homeCard: {
    width: '100%',
    backgroundColor: '#EAF4FF',
    borderRadius: 20,
    paddingVertical: 18,
    paddingHorizontal: 18,
    marginBottom: 14,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'column',
    // sombra suave (iOS / Android)
    shadowColor: '#2B7ED1',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: Platform.OS === 'ios' ? 0.08 : 0.12,
    shadowRadius: 12,
    elevation: 5,
  },
  homeIconWrap: {
    width: 92,
    height: 92,
    borderRadius: 18,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#CFEAFE',
    marginBottom: 12,
  },
  homeCardTitle: {
    color: '#12324A',
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
    lineHeight: 22,
  },

  // Mantengo estilos previos pero ajusto tabBar para ocupar todo el ancho
  tabBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 72,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderTopWidth: 0.5,
    borderTopColor: '#E6EEF9',
    paddingHorizontal: 18,
  },
  tabItem: {
    alignItems: 'center',
  },
  tabItemActive: {
    alignItems: 'center',
  },
  tabText: {
    color: '#9B9B9B',
    fontSize: 12,
    marginTop: 4,
  },
  tabTextActive: {
    color: '#2B7ED1',
    fontSize: 12,
    marginTop: 4,
  },

  // profile screen
  profileContent: {
    alignItems: 'center',
    paddingBottom: 24,
    paddingTop: 8,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginTop: 8,
    marginBottom: 12,
  },
  emailText: {
    color: '#12324A',
    fontSize: 16,
    marginBottom: 12,
    fontWeight: '600',
  },
  editProfileBtn: {
    backgroundColor: '#EAF4FF',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    marginBottom: 18,
  },
  editProfileText: {
    color: '#2B7ED1',
    fontWeight: '700',
  },
  settingRow: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 28,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#E6EEF9',
    marginBottom: 12,
  },
  rowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  rowText: {
    color: '#12324A',
    fontSize: 16,
    marginLeft: 10,
    fontWeight: '600',
  },
  rowRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rowSubText: {
    color: '#9B9B9B',
    marginRight: 8,
  },
  logoutBtn: {
    marginTop: 18,
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#FF3B30',
    paddingVertical: 10,
    alignItems: 'center',
  },
  logoutText: {
    color: '#FF3B30',
    fontWeight: '700',
  },

  // Dictionary screen styles
  dictionaryContent: {
    paddingTop: 8,
    paddingBottom: 24,
  },
  dictionaryTitle: {
    color: '#12324A',
    fontSize: 22,
    fontWeight: '700',
    textAlign: 'center',
    marginVertical: 14,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 28,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginHorizontal: 6,
    borderWidth: 1,
    borderColor: '#E6EEF9',
  },
  searchInput: {
    flex: 1,
    height: 40,
    color: '#12324A',
    paddingLeft: 8,
  },
  searchButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#EAF4FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  historyTitle: {
    color: '#12324A',
    fontSize: 16,
    fontWeight: '700',
    marginTop: 18,
    marginLeft: 8,
    marginBottom: 8,
  },
  historyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 8,
    borderBottomWidth: 0,
  },
  historyLeft: {
    width: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  historyText: {
    flex: 1,
    color: '#12324A',
    fontSize: 16,
    marginLeft: 6,
  },
  deleteButton: {
    width: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Inverse translation screen styles
  inverseContent: {
    paddingTop: 8,
    paddingBottom: 24,
    alignItems: 'center',
  },
  inverseTitle: {
    color: '#12324A',
    fontSize: 22,
    fontWeight: '700',
    textAlign: 'center',
    marginVertical: 12,
  },
  inverseInputContainer: {
    width: '100%',
    paddingHorizontal: 6,
    marginTop: 8,
    marginBottom: 24,
  },
  inverseInput: {
    backgroundColor: '#fff',
    borderRadius: 28,
    height: 48,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: '#E6EEF9',
    color: '#12324A',
  },
  inverseResultLabel: {
    color: '#12324A',
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 18,
    textAlign: 'center',
  },
  inverseIconWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 6,
  },

  // Saved screen styles
  savedContent: {
    paddingTop: 8,
    paddingBottom: 24,
    alignItems: 'center',
  },
  savedTitle: {
    color: '#12324A',
    fontSize: 22,
    fontWeight: '700',
    textAlign: 'center',
    marginVertical: 12,
  },
  savedGrid: {
    width: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 6,
    marginTop: 4,
  },
  savedItem: {
    width: '48%',
    alignItems: 'center',
    marginBottom: 20,
  },
  savedItemTitle: {
    color: '#12324A',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
  },
  savedHandIcon: {
    marginBottom: 10,
  },
  deleteSavedBtn: {
    borderWidth: 1,
    borderColor: '#FF3B30',
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#fff',
  },
  deleteSavedText: {
    color: '#FF3B30',
    fontWeight: '600',
  },
});