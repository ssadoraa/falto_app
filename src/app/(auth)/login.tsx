import { StyleSheet, Text, View } from 'react-native';

export default function Login() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>
      <Text style={styles.subtitle}>A splash funcionou 🎉</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F6F5F0',
    gap: 8,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#1B1F1D',
  },
  subtitle: {
    fontSize: 16,
    color: '#565D59',
  },
});