import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Text,
  Alert,
} from 'react-native';

export default function StudentInfoScreen({ route, navigation, onSave }) {
  const { type } = route.params || {};
  const [studentName, setStudentName] = useState('');
  const [promotion, setPromotion] = useState('');
  const [school, setSchool] = useState('');

  const typeLabels = {
    complaint: 'Réclamation',
    summons: 'Convocation',
    mentoring: 'Accompagnement',
  };

  const handleNext = () => {
    if (!studentName.trim()) {
      Alert.alert('Erreur', 'Veuillez entrer le nom de l\'étudiant');
      return;
    }
    if (!promotion.trim()) {
      Alert.alert('Erreur', 'Veuillez entrer la promotion');
      return;
    }
    if (!school.trim()) {
      Alert.alert('Erreur', 'Veuillez entrer l\'école');
      return;
    }

    navigation.navigate('Problematic', {
      type,
      studentName,
      promotion,
      school,
    });
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.typeIndicator}>
        <Text style={styles.typeLabel}>
          📋 {typeLabels[type] || 'Nouvelle demande'}
        </Text>
      </View>

      <View style={styles.formContainer}>
        <View style={styles.section}>
          <Text style={styles.label}>Nom de l'étudiant *</Text>
          <TextInput
            style={styles.input}
            placeholder="Ex: Jean Dupont"
            placeholderTextColor="#ccc"
            value={studentName}
            onChangeText={setStudentName}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Promotion *</Text>
          <TextInput
            style={styles.input}
            placeholder="Ex: L2 Informatique 2025-2026"
            placeholderTextColor="#ccc"
            value={promotion}
            onChangeText={setPromotion}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>École *</Text>
          <TextInput
            style={styles.input}
            placeholder="Ex: École Polytechnique"
            placeholderTextColor="#ccc"
            value={school}
            onChangeText={setSchool}
          />
        </View>

        <Text style={styles.requiredNote}>* Champs obligatoires</Text>
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.cancelButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.cancelButtonText}>Annuler</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
          <Text style={styles.nextButtonText}>Suivant →</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  typeIndicator: {
    backgroundColor: '#6200ee',
    paddingVertical: 15,
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  typeLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  formContainer: {
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  section: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#fff',
    borderColor: '#ddd',
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 16,
    color: '#333',
  },
  requiredNote: {
    fontSize: 12,
    color: '#999',
    marginTop: 10,
    fontStyle: 'italic',
  },
  buttonContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 20,
    gap: 10,
  },
  cancelButton: {
    flex: 1,
    paddingVertical: 12,
    backgroundColor: '#e0e0e0',
    borderRadius: 10,
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  nextButton: {
    flex: 1,
    paddingVertical: 12,
    backgroundColor: '#6200ee',
    borderRadius: 10,
    alignItems: 'center',
  },
  nextButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
});
