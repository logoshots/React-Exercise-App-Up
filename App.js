import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import Home from "./components/Home";
import RepetitionExercise from "./components/RepetitionExercise";
import DurationExercise from "./components/DurationExercise";
import WeightExercise from "./components/WeightExercise";

const Stack = createNativeStackNavigator();

export default function App() {
  const exercises = [
    { name: "Pushups", screen: "RepetitionExercise", suggested: "Weightlifting" },
    { name: "Planking", screen: "DurationExercise", suggested: "Running" },
    { name: "Running", screen: "DurationExercise", suggested: "Pushups" },
    { name: "Weightlifting", screen: "WeightExercise", suggested: "Planking" },
  ];

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home">
          {(props) => <Home {...props} exercises={exercises} />}
        </Stack.Screen>
        <Stack.Screen name="RepetitionExercise">
          {(props) => <RepetitionExercise {...props} exercises={exercises} />}
        </Stack.Screen>
        <Stack.Screen name="DurationExercise">
          {(props) => <DurationExercise {...props} exercises={exercises} />}
        </Stack.Screen>
        <Stack.Screen name="WeightExercise">
          {(props) => <WeightExercise {...props} exercises={exercises} />}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}