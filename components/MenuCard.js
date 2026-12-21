import { View, Text, Pressable, StyleSheet } from 'react-native';

export default function MenuCard({ name, price, details = 'No details yet', onPress }) {
  return (
    <Pressable onPress={onPress}>
      <View style={styles.card}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.price}>Rs. {price}</Text>
        <Text style={styles.details}>{details}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
  },
  name: { fontSize: 18, fontWeight: 'bold' },
  price: { fontSize: 16, color: 'green', marginVertical: 2 },
  details: { fontSize: 14, color: '#666' },
});