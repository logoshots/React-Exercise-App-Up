import { Button, Text } from "@rneui/themed";
import { useState } from "react";
import { StyleSheet, View } from "react-native";

export default function RepetitionExercise({ navigation, route, exercises }) {
  const { name } = route.params;
  const [count, setCount] = useState(0);

  const currentExercise = exercises.find((ex) => ex.name === name);

  return (
    <View style={styles.container}>
      <Text h3 style={styles.title}>{name}</Text>
      <Text style={styles.counter}>Repetitions: {count}</Text>

      <Button title="Add Rep" onPress={() => setCount(count + 1)} containerStyle={styles.button} />
      
      <Button title="Reset" onPress={() => setCount(0)} containerStyle={[styles.button, { marginTop: 10 }]} />
      <Button title={`Suggested Exercise: ${currentExercise.suggested}`}
        onPress={() =>
          navigation.push(
            exercises.find(ex => ex.name === currentExercise.suggested).screen,
            { name: currentExercise.suggested }
          )
        }
        containerStyle={[styles.button, { marginTop: 10 }]}
      />
      <Button title="Home" onPress={() => navigation.navigate("Home")} containerStyle={[styles.button, { marginTop: 10 }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: "center", marginVertical: 20 },
  title: { marginBottom: 10 },
  counter: { fontSize: 18, marginBottom: 10 },
  button: {
    backgroundColor: '#e3aa3f',
    borderRadius: 16,
    width: 200,
    marginVertical: 5,
  }
});