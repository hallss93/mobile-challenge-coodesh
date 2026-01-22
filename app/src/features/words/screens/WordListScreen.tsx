import { StyleSheet, Text, View } from 'react-native';

export function WordListScreen() {
  return (
    <View style={styles.root}>
      <Text style={styles.title}>Palavras em inglês</Text>
      <Text style={styles.subtitle}>Conteúdo de listagem será implementado aqui.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#475569',
  },
});
