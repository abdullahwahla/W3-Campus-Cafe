import { useState } from 'react';
import { View, Text, FlatList, Pressable, StyleSheet } from 'react-native';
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
  const [count, setCount] = useState(0);
  const [total, setTotal] = useState(0);

  const handleAdd = (item) => {
    setCount(count + 1);
    setTotal(total + item.price);
  };

  const handleClear = () => {
    setCount(0);
    setTotal(0);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>W3 Campus Cafe</Text>
      <Text style={styles.count}>{MENU.length} items on the menu</Text>

      <FlatList
        data={MENU}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <MenuCard
            name={item.name}
            price={item.price}
            details={item.details}
            onPress={() => handleAdd(item)}
          />
        )}
        ListEmptyComponent={<Text style={styles.empty}>No items found</Text>}
      />

      <View style={styles.footer}>
        <Text style={styles.summary}>Items: {count}</Text>
        <Text style={styles.summary}>Total: Rs. {total}</Text>
        <Pressable style={styles.button} onPress={handleClear}>
          <Text style={styles.buttonText}>Clear Order</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  title: { fontSize: 26, fontWeight: 'bold', textAlign: 'center', marginBottom: 8 },
  count: { fontSize: 16, marginBottom: 12, color: '#555' },
  empty: { fontSize: 18, textAlign: 'center', marginTop: 30, color: 'red' },
  footer: { borderTopWidth: 1, borderColor: '#ccc', paddingTop: 10 },
  summary: { fontSize: 18, fontWeight: '600', marginBottom: 4 },
  button: {
    backgroundColor: '#d9534f',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});