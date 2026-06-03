import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AsyncStorage from '@react-native-async-storage/async-storage';

import HomeScreen from './screens/HomeScreen';
import StudentInfoScreen from './screens/StudentInfoScreen';
import ProblematicScreen from './screens/ProblematicScreen';
import ResolutionDateScreen from './screens/ResolutionDateScreen';
import RecordsScreen from './screens/RecordsScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  const [records, setRecords] = useState([]);

  useEffect(() => {
    loadRecords();
  }, []);

  const loadRecords = async () => {
    try {
      const savedRecords = await AsyncStorage.getItem('kim_records');
      if (savedRecords) {
        setRecords(JSON.parse(savedRecords));
      }
    } catch (error) {
      console.error('Erreur lors du chargement des enregistrements:', error);
    }
  };

  const saveRecord = async (newRecord) => {
    try {
      const updatedRecords = [...records, { ...newRecord, id: Date.now().toString() }];
      setRecords(updatedRecords);
      await AsyncStorage.setItem('kim_records', JSON.stringify(updatedRecords));
    } catch (error) {
      console.error('Erreur lors de la sauvegarde:', error);
    }
  };

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: '#6200ee',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
            fontSize: 20,
          },
          headerBackTitleVisible: false,
        }}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: 'Kim - Gestion des Réclamations' }}
        />
        <Stack.Screen
          name="StudentInfo"
          options={{ title: 'Informations Étudiant' }}
        >
          {(props) => <StudentInfoScreen {...props} onSave={saveRecord} />}
        </Stack.Screen>
        <Stack.Screen
          name="Problematic"
          options={{ title: 'Description du Problème' }}
        >
          {(props) => <ProblematicScreen {...props} />}
        </Stack.Screen>
        <Stack.Screen
          name="ResolutionDate"
          options={{ title: 'Date de Résolution' }}
        >
          {(props) => <ResolutionDateScreen {...props} />}
        </Stack.Screen>
        <Stack.Screen
          name="Records"
          options={{ title: 'Mes Enregistrements' }}
        >
          {(props) => <RecordsScreen {...props} records={records} />}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}
