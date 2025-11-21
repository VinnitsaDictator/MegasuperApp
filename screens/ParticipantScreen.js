import { useContext, useEffect, useState } from 'react';
import { Alert, Button, ScrollView, StyleSheet, Text, View } from 'react-native';
import ParticipantForm from '../components/ParticipantForm';
import { ProtocolContext } from '../contexts/ProtocolContext';

export default function ParticipantScreen({ navigation, route }) {
  const isA = route.name === 'ParticipantA' || route.params?.participant === 'A';
  const participantKey = isA ? 'A' : 'B';
  const participantLabel = isA ? 'Учасник A' : 'Учасник B';

  const { participants, setParticipant } = useContext(ProtocolContext);

  const [values, setValues] = useState({
    firstName: '',
    lastName: '',
    dob: '',
    phone: '',
    model: '',
    plate: ''
  });

  useEffect(() => {
    const existing = participants && participants[participantKey];
    if (existing) setValues(existing);
  }, [participantKey, participants]);

  function onChange(field, val) {
    setValues(prev => ({ ...prev, [field]: val }));
  }

  function onNext() {
    // basic validation
    if (!values.firstName || !values.lastName || !values.plate) {
      Alert.alert('Помилка', 'Будь ласка, заповніть ім\'я, прізвище та номер авто.');
      return;
    }

    setParticipant(participantKey, values);

    if (isA) {
      navigation.navigate('ParticipantB');
    } else {
      navigation.navigate('Damage');
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>{participantLabel}</Text>
      <ParticipantForm values={values} onChange={onChange} />
      <View style={styles.buttons}>
        <Button title="Назад" onPress={() => navigation.goBack()} />
        <Button title="Далі" onPress={onNext} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  header: { fontSize: 20, fontWeight: '600', marginBottom: 12 },
  buttons: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 20 }
});
