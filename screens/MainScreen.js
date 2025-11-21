import { Button, StyleSheet, Text, View } from 'react-native';

export default function MainScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Оформлення європротоколу</Text>
      <Button
        title="Оформити протокол"
        onPress={() => navigation.navigate('ParticipantA')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  title: {
    fontSize: 22,
    marginBottom: 20,
    fontWeight: '600'
  }
});
