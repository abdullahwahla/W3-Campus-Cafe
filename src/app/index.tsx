import { View, Text, FlatList, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MenuCard from '../../components/MenuCard';

const MENU = [
  { id: '1', name: 'Chicken Burger', price: 250, details: 'Juicy chicken patty with cheese' },
  { id: '2', name: 'Chicken Roll', price: 180, details: 'Paratha roll with mint chutney' },
  { id: '3', name: 'French Fries', price: 120 },
  { id: '4', name: 'Samosa', price: 50 },
  { id: '5', name: 'Doodh Patti Tea', price: 70, details: 'Hot and fresh' },
];

export default function Index() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>W3 Campus Cafe</Text>
      <Text style={styles.count}>{MENU.length} items on the menu</Text>

      <FlatList
        data={MENU}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <MenuCard name={item.name} price={item.price} details={item.details} />
        )}
        ListEmptyComponent={<Text style={styles.empty}>No items found</Text>}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  title: { fontSize: 26, fontWeight: 'bold', textAlign: 'center', marginBottom: 8 },
  count: { fontSize: 16, marginBottom: 12, color: '#555' },
  row: { fontSize: 18, paddingVertical: 6 },
  empty: { fontSize: 18, textAlign: 'center', marginTop: 30, color: 'red' },
});