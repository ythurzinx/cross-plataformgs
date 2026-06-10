import { StyleSheet, Text, View } from "react-native";

export default function DataCard({ title, value, detail }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.detail}>{detail}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#10233d",
    borderColor: "#24496f",
    borderWidth: 1,
    borderRadius: 16,
    padding: 16,
    width: "48%",
    marginBottom: 12
  },
  title: {
    color: "#b9d8ff",
    fontSize: 14,
    marginBottom: 8
  },
  value: {
    color: "#ffffff",
    fontSize: 26,
    fontWeight: "bold"
  },
  detail: {
    color: "#7dd3fc",
    marginTop: 6,
    fontSize: 12
  }
});
