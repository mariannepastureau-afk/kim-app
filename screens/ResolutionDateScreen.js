import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Text,
  Alert,
  Platform,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';

export default function ResolutionDateScreen({ route, navigation, onSave }) {
  const { type, studentName, promotion, school, problematic } = route.params || {};
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);

  const typeLabels = {
    complaint: 'Réclamation',
    summons: 'Convocation',
    mentoring: 'Accompagnement',
  };

  const handleDateChange = (event, selectedDate) => {
    if (Platform.OS === 'android') {
      setShowDatePicker(false);
    }
    if (selectedDate) {
      setDate(selectedDate);
    }
  };

  const handleSave = () => {
    if (!date) {
      Alert.alert('Erreur', 'Veuillez sélectionner une date');
      return;
    }

    const record = {
      type,
      studentName,
      promotion,
      school,
      problematic,
      resolutionDate: date.toISOString().split('T')[0],
      createdAt: new Date().toISOString(),
    };

    onSave(record);

    Alert.alert(
      'Succès',
      'Votre enregistrement a été sauvegardé avec succès!',
      [
        {
          text: 'OK',
          onPress: () => {
            navigation.popToTop();
          },
        },
      ]
    );
  };

  const formattedDate = date.toLocaleDateString('fr-FR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <ScrollView style={styles.container}>
      <View style={styles.progressBar}>
        <View style={styles.progressStep}>
          <Text style={styles.progressNumber}>4/4</Text>
        </View>
        <Text style={styles.progressText}>Date de résolution</Text>
      </View>

      <View style={styles.summaryCard}>
        <Text style={styles.summaryTitle}>Résumé de votre dossier</Text>
        <View style={styles.summaryItem}>
          <Text style={styles.summaryLabel}>Type:</Text>
          <Text style={styles.summaryValue}>{typeLabels[type]}</Text>
        </View>
        <View style={styles.summaryItem}>
          <Text style={styles.summaryLabel}>Étudiant:</Text>
          <Text style={styles.summaryValue}>{studentName}</Text>
        </View>
        <View style={styles.summaryItem}>
          <Text style={styles.summaryLabel}>Promotion:</Text>
          <Text style={styles.summaryValue}>{promotion}</Text>
        </View>
        <View style={styles.summaryItem}>
          <Text style={styles.summaryLabel}>École:</Text>
          <Text style={styles.summaryValue}>{school}</Text>
        </View>
      </View>

      <View style={styles.formContainer}>
        <Text style={styles.label}>Date de résolution prévue *</Text>

        <TouchableOpacity
          style={styles.dateButton}
          onPress={() => setShowDatePicker(true)}
        >
          <Text style={styles.dateButtonIcon}>📅</Text>
          <Text style={styles.dateButtonText}>{formattedDate}</Text>
        </TouchableOpacity>

        {showDatePicker && (
          <DateTimePicker
            value={date}
            mode="date"
            display={Platform.OS === 'ios' ? 'spinner' : 'default'}
            onChange={handleDateChange}
          />
        )}

        <View style={styles.problemPreview}>
          <Text style={styles.problemLabel}>Problématique:</Text>
          <View style={styles.problemText}>
            <Text style={styles.problemContent}>{problematic}</Text>
          </View>
        </View>
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.cancelButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.cancelButtonText}>Annuler</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveButtonText}>✓ Enregistrer</Text>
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
  summaryCard: {
    backgroundColor: '#fff',
    marginHorizontal: 20,
    marginTop: 15,
    paddingVertical: 15,
    paddingHorizontal: 15,
    borderRadius: 10,
    borderColor: '#e0e0e0',
    borderWidth: 1,
  },
  summaryTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  summaryItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
    paddingBottom: 8,
    borderBottomColor: '#f0f0f0',
    borderBottomWidth: 1,
  },
  summaryLabel: {
    fontSize: 12,
    color: '#999',
    fontWeight: '600',
  },
  summaryValue: {
    fontSize: 12,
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
  dateButton: {
    backgroundColor: '#fff',
    borderColor: '#6200ee',
    borderWidth: 2,
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 15,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 20,
  },
  dateButtonIcon: {
    fontSize: 24,
  },
  dateButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#6200ee',
  },
  problemPreview: {
    backgroundColor: '#f9f9f9',
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderLeftColor: '#FFD700',
    borderLeftWidth: 4,
  },
  problemLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#999',
    marginBottom: 8,
  },
  problemText: {
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  problemContent: {
    fontSize: 13,
    color: '#666',
    lineHeight: 20,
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
  saveButton: {
    flex: 1,
    paddingVertical: 12,
    backgroundColor: '#4CAF50',
    borderRadius: 10,
    alignItems: 'center',
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
});
