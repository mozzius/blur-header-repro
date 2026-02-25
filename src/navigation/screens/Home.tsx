import { useNavigation } from "@react-navigation/native";
import { useLayoutEffect, useState } from "react";
import { Button, StyleSheet, Switch, Text, View } from "react-native";

export function Home() {
  const navigation = useNavigation();
  const [headerShown, setHeaderShown] = useState(true);

  useLayoutEffect(() => {
    navigation.setOptions({ headerShown });
  }, [navigation, headerShown]);

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <Text>headerShown</Text>
        <Switch value={headerShown} onValueChange={setHeaderShown} />
      </View>
      <Button
        title="Go to Detail"
        onPress={() => navigation.navigate("Detail")}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 16,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
});
