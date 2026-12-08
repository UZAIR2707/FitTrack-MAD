import { Stack } from "expo-router";
import { View } from "react-native";

export default function RootLayout() {
  return (
    <View style={{ flex: 1 }}>
      <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor: "#101827",
            borderBottomWidth: 0.5,
            borderBottomColor: "#344054",
          },
          headerTintColor: "white",
          headerTitleStyle: {
            fontWeight: "bold",
            fontSize: 20,
          },
          headerTitleAlign: "left",
          headerShadowVisible: false,
          headerStatusBarHeight: 0,
        }}
      >
        <Stack.Screen
          name="index"
          options={{
            title: "FitTrack",
          }}
        />
        <Stack.Screen
          name="exercises"
          options={{ title: "Exercise Library" }}
        />
        <Stack.Screen name="planner" options={{ title: "Workout Planner" }} />
      </Stack>
    </View>
  );
}
