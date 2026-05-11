import { useNavigation, useRoute } from '@react-navigation/native'; // Importamos los hooks
import { Button, StyleSheet, Text, View } from 'react-native';

export default function DetalleScreen() {
  const route = useRoute(); // Recuperamos los datos con el hook 
  const navigation = useNavigation();
  const { item } = route.params; 

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.image}>{item.imagen}</Text>
        <Text style={styles.title}>{item.nombre}</Text>
        <Text style={styles.description}>{item.descripcion}</Text>
      </View>
      
      {/* Botón con navigation.goBack() [cite: 15, 60] */}
      <Button 
        title="Volver al catálogo" 
        onPress={() => navigation.goBack()} 
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, alignItems: 'center' },
  card: { backgroundColor: '#fff', padding: 20, borderRadius: 10, alignItems: 'center', marginBottom: 20, width: '100%' },
  image: { fontSize: 80, marginBottom: 10 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 10 },
  description: { fontSize: 16, textAlign: 'center', color: '#555' }
});