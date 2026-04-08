import { Button, Text } from "@rneui/themed";
import { useState } from "react";
import { StyleSheet, View } from "react-native";

export default function WeightExercise({ navigation, route, exercises }) {
  const { name } = route.params;
  const [weight, setWeight] = useState(0);

  const currentExercise = exercises.find((ex) => ex.name === name);

  return (
    <View style={styles.container}>
      <Text h3 style={styles.title}>{name}</Text>
      <Text style={styles.counter}>Weight: {weight} lbs</Text>

      <Button title="Add 5 lbs" onPress={() => setWeight(weight + 5)} containerStyle={styles.button} />
      <Button title="Add 10 lbs" onPress={() => setWeight(weight + 10)} containerStyle={styles.button} />
      <Button title="Add 25 lbs" onPress={() => setWeight(weight + 25)} containerStyle={styles.button} />
      <Button title="Add 45 lbs" onPress={() => setWeight(weight + 45)} containerStyle={styles.button} />

      <Button title="Reset" onPress={() => setWeight(0)} containerStyle={[styles.button, { marginTop: 10 }]} />
      <Button title={`Suggested Exercise: ${currentExercise.suggested}`}
        onPress={() =>
          navigation.push(
            exercises.find((ex) => ex.name === currentExercise.suggested).screen,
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