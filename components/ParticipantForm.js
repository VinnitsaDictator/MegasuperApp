import { StyleSheet, Text, TextInput, View } from 'react-native';

export default function ParticipantForm({ values, onChange }) {
  return (
    <View>
      <Text style={styles.label}>Ім'я</Text>
      <TextInput style={styles.input} value={values.firstName} onChangeText={text => onChange('firstName', text)} />

      <Text style={styles.label}>Прізвище</Text>
      <TextInput style={styles.input} value={values.lastName} onChangeText={text => onChange('lastName', text)} />

      <Text style={styles.label}>Дата народження</Text>
      <TextInput style={styles.input} value={values.dob} onChangeText={text => onChange('dob', text)} placeholder="дд.мм.рррр" />

      <Text style={styles.label}>Телефон</Text>
      <TextInput style={styles.input} value={values.phone} onChangeText={text => onChange('phone', text)} keyboardType="phone-pad" />

      <Text style={styles.label}>Модель авто</Text>
      <TextInput style={styles.input} value={values.model} onChangeText={text => onChange('model', text)} />

      <Text style={styles.label}>Номер авто</Text>
      <TextInput style={styles.input} value={values.plate} onChangeText={text => onChange('plate', text)} />
    </View>
  );
}

const styles = StyleSheet.create({
  label: { marginTop: 12, marginBottom: 4, fontWeight: '500' },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 8, borderRadius: 6 }
});
