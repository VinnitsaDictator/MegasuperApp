import { useContext, useEffect, useState } from 'react';
import { Alert, Button, StyleSheet, Text, TextInput, View } from 'react-native';
import { ProtocolContext } from '../contexts/ProtocolContext';

export default function DamageScreen({ navigation }) {
  const { damage, setDamageInfo, participants, resetProtocol } = useContext(ProtocolContext);

  const [side, setSide] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    if (damage) {
      setSide(damage.side || '');
      setDescription(damage.description || '');
    }
  }, [damage]);

  function onFinish() {
    if (!side) {
      Alert.alert('Помилка', 'Оберіть сторону пошкодження.');
      return;
    }

    setDamageInfo({ side, description });

    // Here we could show a confirmation or a summary. For now, reset and go to main.
    Alert.alert('Готово', 'Дані збережені', [
      { text: 'OK', onPress: () => { resetProtocol(); navigation.navigate('Main'); } }
    ]);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Оберіть сторону пошкодження</Text>
      <View style={styles.row}>
        <Button title="Ліва" onPress={() => setSide('Ліва')} color={side==='Ліва' ? '#1976D2' : undefined} />
        <Button title="Права" onPress={() => setSide('Права')} color={side==='Права' ? '#1976D2' : undefined} />
        <Button title="Задня" onPress={() => setSide('Задня')} color={side==='Задня' ? '#1976D2' : undefined} />
        <Button title="Передня" onPress={() => setSide('Передня')} color={side==='Передня' ? '#1976D2' : undefined} />
      </View>

      <Text style={styles.label}>Короткий опис</Text>
      <TextInput style={styles.input} value={description} onChangeText={setDescription} multiline placeholder="Коротко опишіть пошкодження" />

      <View style={styles.actions}>
        <Button title="Назад" onPress={() => navigation.goBack()} />
        <Button title="Завершити" onPress={onFinish} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 18, marginBottom: 12 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 },
  label: { marginBottom: 6, fontWeight: '500' },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 8, borderRadius: 6, minHeight: 80, textAlignVertical: 'top' },
  actions: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 20 }
});
