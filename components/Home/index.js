import { FlatList, StyleSheet, View } from "react-native";
import { Button, Text } from "@rneui/themed";

export default function Home({ navigation, exercises }) {
  return (
    <View style={styles.container}>
      <Text h3 style={styles.title}>Exercises</Text>

      <FlatList
        data={exercises}
        keyExtractor={(item) => item.name}
        renderItem={({ item }) => (
          <Button
            title={item.name}
            containerStyle={styles.button}
            onPress={() =>
              navigation.navigate(item.screen, { name: item.name })
            }
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center", padding: 20 },
  title: { marginBottom: 20 },
  button: {
    borderRadius: 16,
    width: 200,
    marginVertical: 5,
  }
});