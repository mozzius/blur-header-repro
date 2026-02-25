import { ScrollView, StyleSheet, Text, View } from "react-native";

export function Detail() {
  const cubes = Array.from({ length: 50 }, (_, i) => i);

  return (
    <ScrollView
      style={styles.scrollView}
      contentContainerStyle={styles.content}
    >
      {cubes.map((i) => (
        <View key={i} style={styles.cube}>
          <Text style={styles.cubeText}>{i + 1}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 16,
    gap: 12,
  },
  cube: {
    height: 20,
    backgroundColor: "#ccc",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  cubeText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#666",
  },
});
