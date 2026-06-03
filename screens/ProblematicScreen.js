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

export default function ProblematicScreen({ route, navigation }) {
  const { type, studentName, promotion, school } = route.params || {};
  const [problematic, setProblematic] = useState('');

  const typeLabels = {
    complaint: 'Réclamation',
    summons: 'Convocation',
    mentoring: 'Accompagnement',
  };

  const handleNext = () => {
    if (!problematic.trim()) {
      Alert.alert('Erreur', 'Veuillez décrire la problématique');
      return;
    }

    navigation.navigate('ResolutionDate', {
      type,
      studentName,
      promotion,
      school,
      problematic,
    });
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.progressBar}>
        <View style={styles.progressStep}>
          <Text style={styles.progressNumber}>3/4</Text>
        </View>
        <Text style={styles.progressText}>Description du problème</Text>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.studentInfo}>
          👤 {studentName} • 📚 {promotion}
        </Text>
      </View>

      <View style={styles.formContainer}>
        <Text style={styles.label}>
          Décrivez la problématique ou la réclamation *
        </Text>
        <TextInput
          style={styles.textArea}
          placeholder="Entrez les détails de votre réclamation, convocation ou demande d'accompagnement..."
          placeholderTextColor="#ccc"
          value={problematic}
          onChangeText={setProblematic}
          multiline
          numberOfLines={8}
          textAlignVertical="top"
        />

        <Text style={styles.charCount}>{problematic.length} caractères</Text>
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonText}>← Précédent</Text>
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
  progressBar: {
    backgroundColor: '#6200ee',
    paddingVertical: 15,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
  },
  progressStep: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressNumber: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#6200ee',
  },
  progressText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
    flex: 1,
  },
  infoCard: {
    backgroundColor: '#fff',
    marginHorizontal: 20,
    marginTop: 15,
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderRadius: 10,
    borderLeftColor: '#6200ee',
    borderLeftWidth: 4,
  },
  studentInfo: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
  },
  formContainer: {
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 10,
  },
  textArea: {
    backgroundColor: '#fff',
    borderColor: '#ddd',
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 14,
    color: '#333',
    minHeight: 150,
  },
  charCount: {
    fontSize: 12,
    color: '#999',
    marginTop: 8,
    textAlign: 'right',
  },
  buttonContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 20,
    gap: 10,
  },
  backButton: {
    flex: 1,
    paddingVertical: 12,
    backgroundColor: '#e0e0e0',
    borderRadius: 10,
    alignItems: 'center',
  },
  backButtonText: {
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
