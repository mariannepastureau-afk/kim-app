import React from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Text,
  Dimensions,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';

const { width } = Dimensions.get('window');

export default function HomeScreen({ navigation }) {
  const handleNavigation = (type, screen) => {
    navigation.navigate(screen, { type });
  };

  const buttons = [
    {
      id: 1,
      label: 'Réclamation',
      icon: '⚠️',
      color: '#FF6B6B',
      screen: 'StudentInfo',
      type: 'complaint',
    },
    {
      id: 2,
      label: 'Convocation',
      icon: '📋',
      color: '#4ECDC4',
      screen: 'StudentInfo',
      type: 'summons',
    },
    {
      id: 3,
      label: 'Accompagnement',
      icon: '🎓',
      color: '#45B7D1',
      screen: 'StudentInfo',
      type: 'mentoring',
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      <View style={styles.header}>
        <Text style={styles.title}>Kim</Text>
        <Text style={styles.subtitle}>
          Gestion des Réclamations et Accompagnement Pédagogique
        </Text>
      </View>

      <View style={styles.buttonsContainer}>
        {buttons.map((button) => (
          <TouchableOpacity
            key={button.id}
            style={[styles.button, { backgroundColor: button.color }]}
            onPress={() => handleNavigation(button.type, button.screen)}
            activeOpacity={0.8}
          >
            <Text style={styles.icon}>{button.icon}</Text>
            <Text style={styles.buttonLabel}>{button.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity
        style={styles.recordsButton}
        onPress={() => navigation.navigate('Records')}
      >
        <Text style={styles.recordsButtonIcon}>📊</Text>
        <Text style={styles.recordsButtonLabel}>Voir mes enregistrements</Text>
      </TouchableOpacity>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Version 1.0.0 © 2026 - Application Kim
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#6200ee',
    paddingVertical: 40,
    paddingHorizontal: 20,
    alignItems: 'center',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  title: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 14,
    color: '#e0e0e0',
    textAlign: 'center',
  },
  buttonsContainer: {
    paddingHorizontal: 20,
    paddingVertical: 30,
    gap: 15,
  },
  button: {
    paddingVertical: 25,
    paddingHorizontal: 20,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8,
  },
  icon: {
    fontSize: 40,
    marginBottom: 10,
  },
  buttonLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  recordsButton: {
    marginHorizontal: 20,
    marginVertical: 20,
    paddingVertical: 15,
    paddingHorizontal: 20,
    backgroundColor: '#fff',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    borderColor: '#6200ee',
    borderWidth: 2,
  },
  recordsButtonIcon: {
    fontSize: 24,
    marginRight: 10,
  },
  recordsButtonLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#6200ee',
  },
  footer: {
    paddingVertical: 20,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    color: '#999',
  },
});
