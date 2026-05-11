import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const productos = [
  { id: '1', nombre: 'Smartphone X1', descripcion: 'Pantalla AMOLED de 6.5 pulgadas, procesador octa-core, 128GB. Ideal para alto rendimiento.', imagen: '📱' },
  { id: '2', nombre: 'Tablet Pro', descripcion: '10 pulgadas, 4G, 64GB de almacenamiento.', imagen: '💊' },
  { id: '3', nombre: 'Auriculares BT', descripcion: 'Cancelación de ruido activa, 20 horas de batería.', imagen: '🎧' },
  { id: '4', nombre: 'Cámara DSL', descripcion: '24MP, lente intercambiable, grabación 4K.', imagen: '📷' },
  { id: '5', nombre: 'Smartwatch Z', descripcion: 'Monitor de ritmo cardíaco, resistente al agua.', imagen: '⌚' },
];

export default function ListaScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <FlatList
        data={productos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={styles.itemCard}
            /* Pasamos el objeto completo como parámetro de ruta */
            onPress={() => navigation.navigate('Detalle Screen', { item })} 
          >
            <Text style={styles.icon}>{item.imagen}</Text>
            <View>
              <Text style={styles.title}>{item.nombre}</Text>
              <Text numberOfLines={1}>{item.descripcion}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, backgroundColor: '#f5f5f5' },
  itemCard: { flexDirection: 'row', padding: 15, backgroundColor: '#fff', marginBottom: 10, borderRadius: 8, alignItems: 'center' },
  title: { fontWeight: 'bold', fontSize: 16 },
  icon: { fontSize: 30, marginRight: 15 }
});