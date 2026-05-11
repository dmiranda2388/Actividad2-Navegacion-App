import { StyleSheet, Text, View } from 'react-native';

export default function AcercaDeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Catálogo Tech v1.0</Text>
      <Text style={styles.sub}>App de demostración React Native</Text>
      
      <View style={styles.row}>
        <Text style={styles.label}>Integrante 1:</Text>
        <Text>Ana García</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Integrante 2:</Text>
        <Text>Luis Torres</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Carrera:</Text>
        <Text>Ing. Sistemas</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Materia:</Text>
        <Text>Apps Móviles</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  header: { fontSize: 22, fontWeight: 'bold', textAlign: 'center' },
  sub: { fontSize: 14, textAlign: 'center', marginBottom: 30, color: '#666' },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 10, borderBottomWidth: 1, borderColor: '#ccc' },
  label: { fontWeight: 'bold' }
});