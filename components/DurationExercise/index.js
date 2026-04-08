import { Button, Text } from "@rneui/themed";
import { useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";

export default function DurationExercise({ navigation, route, exercises }) {
  const { name } = route.params;
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  const currentExercise = exercises.find((ex) => ex.name === name);

  useEffect(() => {
    let interval = null;
    if (isRunning) {
      interval = setInterval(() => setSeconds(prev => prev + 1), 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isRunning]);

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  const formattedTime = `${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`;

  return (
    <View style={styles.container}>
      <Text h3 style={styles.title}>{name}</Text>
      <Text style={styles.counter}>{formattedTime}</Text>

      <Button title="Start" onPress={() => setIsRunning(true)} containerStyle={styles.button} />
      <Button title="Stop" onPress={() => setIsRunning(false)} containerStyle={styles.button} />

      <Button title="Reset" onPress={() => { setIsRunning(false); setSeconds(0); }} containerStyle={[styles.button, { marginTop: 10 }]} />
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
    borderRadius: 16,
    width: 200,
    marginVertical: 5,
  }
});