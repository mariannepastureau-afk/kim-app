import React from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Text,
  TouchableOpacity,
  FlatList,
} from 'react-native';

const typeLabels = {
  complaint: '⚠️ Réclamation',
  summons: '📋 Convocation',
  mentoring: '🎓 Accompagnement',
};

const RecordCard = ({ record }) => {
  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.typeLabel}>{typeLabels[record.type]}</Text>
        <Text style={styles.dateLabel}>
          {new Date(record.createdAt).toLocaleDateString('fr-FR')}
        </Text>
      </View>

      <View style={styles.cardContent}>
        <View style={styles.infoRow}>
          <Text style={styles.label}>👤 Étudiant:</Text>
          <Text style={styles.value}>{record.studentName}</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.label}>📚 Promotion:</Text>
          <Text style={styles.value}>{record.promotion}</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.label}>🏫 École:</Text>
          <Text style={styles.value}>{record.school}</Text>
        </View>

        <View style={styles.problemSection}>
          <Text style={styles.label}>Problématique:</Text>
          <Text style={styles.problemText}>{record.problematic}</Text>
        </View>

        <View style={styles.resolutionRow}>
          <Text style={styles.label}>📅 Résolution prévue:</Text>
          <Text style={styles.resolutionDate}>{record.resolutionDate}</Text>
        </View>
      </View>
    </View>
  );
};

export default function RecordsScreen({ records, navigation }) {
  return (
    <View style={styles.container}>
      {records.length === 0 ? (
        <ScrollView contentContainerStyle={styles.emptyContainer}>
          <Text style={styles.emptyIcon}>📭</Text>
          <Text style={styles.emptyTitle}>Aucun enregistrement</Text>
          <Text style={styles.emptyText}>
            Vous n'avez pas encore créé d'enregistrement. Commencez par créer
            une nouvelle réclamation, convocation ou demande d'accompagnement.
          </Text>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => navigation.navigate('Home')}
          >
            <Text style={styles.actionButtonText}>Créer un nouveau dossier</Text>
          </TouchableOpacity>
        </ScrollView>
      ) : (
        <View style={styles.recordsContainer}>
          <View style={styles.statsBar}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{records.length}</Text>
              <Text style={styles.statLabel}>Total</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>
                {records.filter((r) => r.type === 'complaint').length}
              </Text>
              <Text style={styles.statLabel}>Réclamations</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>
                {records.filter((r) => r.type === 'summons').length}
              </Text>
              <Text style={styles.statLabel}>Convocations</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>
                {records.filter((r) => r.type === 'mentoring').length}
              </Text>
              <Text style={styles.statLabel}>Accompagnements</Text>
            </View>
          </View>

          <FlatList
            data={records.slice().reverse()}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => <RecordCard record={item} />}
            contentContainerStyle={styles.listContent}
            scrollEnabled={false}
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  emptyContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  emptyIcon: {
    fontSize: 80,
    marginBottom: 20,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  emptyText: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
    marginBottom: 30,
    lineHeight: 20,
  },
  actionButton: {
    backgroundColor: '#6200ee',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 10,
  },
  actionButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  recordsContainer: {
    flex: 1,
  },
  statsBar: {
    backgroundColor: '#6200ee',
    flexDirection: 'row',
    paddingVertical: 15,
    paddingHorizontal: 10,
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  statLabel: {
    fontSize: 11,
    color: '#e0e0e0',
    marginTop: 2,
  },
  listContent: {
    paddingHorizontal: 15,
    paddingVertical: 15,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 15,
    borderColor: '#e0e0e0',
    borderWidth: 1,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  cardHeader: {
    backgroundColor: '#f9f9f9',
    paddingHorizontal: 15,
    paddingVertical: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomColor: '#e0e0e0',
    borderBottomWidth: 1,
  },
  typeLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6200ee',
  },
  dateLabel: {
    fontSize: 12,
    color: '#999',
  },
  cardContent: {
    paddingHorizontal: 15,
    paddingVertical: 12,
  },
  infoRow: {
    flexDirection: 'row',
    marginBottom: 8,
    justifyContent: 'space-between',
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    color: '#666',
  },
  value: {
    fontSize: 12,
    color: '#333',
    fontWeight: '500',
  },
  problemSection: {
    marginVertical: 8,
    paddingVertical: 8,
    borderTopColor: '#e0e0e0',
    borderTopWidth: 1,
  },
  problemText: {
    fontSize: 12,
    color: '#555',
    marginTop: 5,
    lineHeight: 18,
  },
  resolutionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 8,
    borderTopColor: '#e0e0e0',
    borderTopWidth: 1,
  },
  resolutionDate: {
    fontSize: 12,
    color: '#4CAF50',
    fontWeight: 'bold',
  },
});
