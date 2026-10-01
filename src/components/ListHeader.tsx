import { StyleSheet, Text, View } from "react-native";

type ListHeaderProps = {
  title: string;
  itemCount: number;
};

export default function ListHeader({
  title,
  itemCount,
}: ListHeaderProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.itemCount}>{itemCount} items</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
  },

  itemCount: {
    fontSize: 14,
    marginTop: 4,
  },
});