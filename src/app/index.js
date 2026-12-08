import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

export default function Home() {
  const router = useRouter();
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.heading}>Welcome Back, User!</Text>
        <Text style={styles.subtitle}>Let's get Stronger.</Text>
      </View>
      <View style={styles.workoutCard}>
        <Text style={styles.cardLabel}>Today's Workout</Text>
        <Text style={styles.workoutTitle}>Chest & Triceps</Text>
        <Text style={styles.workoutInfo}>6 Exercises • 45 Minutes</Text>
        <Text style={styles.startButton}>Start Workout</Text>
      </View>
      <Text style={styles.sectionTitle}>YOUR FITNESS TOOLS</Text>

      <Pressable
        style={styles.quickCard}
        onPress={() => router.push("/exercises")}
      >
        <Ionicons name="barbell-outline" size={28} color="#B9F36B" />

        <View style={styles.quickText}>
          <Text style={styles.quickTitle}>Exercise Library</Text>
          <Text style={styles.quickSubtitle}>
            Explore exercises by muscle group
          </Text>
        </View>

        <Ionicons name="chevron-forward" size={20} color="#AAB6C8" />
      </Pressable>

      <Pressable
        style={styles.quickCard}
        onPress={() => router.push("/planner")}
      >
        <Ionicons name="calendar-outline" size={24} color="#B9F36B" />

        <View style={styles.quickText}>
          <Text style={styles.quickTitle}>Workout Planner</Text>
          <Text style={styles.quickSubtitle}>
            Organize your weekly workout split
          </Text>
        </View>

        <Ionicons name="chevron-forward" size={20} color="#8A94A6" />
      </Pressable>
      {/* <View style={styles.quickCard}>
        <Ionicons name="calendar-outline" size={28} color="#B9F36B" />
        <View style={styles.quickText}>
          <Text style={styles.quickTitle}>Workout Planner</Text>
          <Text style={styles.quickSubtitle}>
            Organize your weekly workout split
          </Text>
        </View>
        <Ionicons name="chevron-forward" size={20} color="#AAB6C8" />
      </View> */}

      <View style={styles.quickCard}>
        <Ionicons name="stats-chart-outline" size={28} color="#B9F36B" />
        <View style={styles.quickText}>
          <Text style={styles.quickTitle}>My Progress</Text>
          <Text style={styles.quickSubtitle}>Monitor your weight progress</Text>
        </View>
        <Ionicons name="chevron-forward" size={20} color="#AAB6C8" />
      </View>

      <View style={styles.quickCard}>
        <Ionicons name="calculator-outline" size={28} color="#B9F36B" />
        <View style={styles.quickText}>
          <Text style={styles.quickTitle}>BMI Calculator</Text>
          <Text style={styles.quickSubtitle}>
            Calculate BMI and calorie estimates
          </Text>
        </View>
        <Ionicons name="chevron-forward" size={20} color="#AAB6C8" />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#101827",
    padding: 20,
  },

  header: {
    marginTop: 15,
    marginBottom: 25,
  },

  heading: {
    color: "white",
    fontSize: 28,
    fontWeight: "bold",
    marginTop: 8,
  },

  subtitle: {
    color: "#AAB6C8",
    fontSize: 15,
    marginTop: 8,
  },

  workoutCard: {
    backgroundColor: "#1D3040",
    padding: 20,
    borderRadius: 15,
  },

  cardLabel: {
    color: "#B9F36B",
    fontSize: 12,
  },

  workoutTitle: {
    color: "white",
    fontSize: 23,
    fontWeight: "bold",
    marginTop: 15,
  },

  workoutInfo: {
    color: "#AAB6C8",
    marginTop: 8,
  },

  startButton: {
    backgroundColor: "#B9F36B",
    color: "#17230B",
    textAlign: "center",
    padding: 12,
    borderRadius: 10,
    fontWeight: "bold",
    marginTop: 20,
    overflow: "hidden",
  },

  sectionTitle: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 25,
    marginBottom: 15,
  },

  quickCard: {
    backgroundColor: "#1D3040",
    padding: 18,
    borderRadius: 15,
    gap: 25,
    marginTop: 15,
    marginBottom: 15,
    flexDirection: "row",
    alignItems: "center",
  },

  quickTitle: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },

  quickSubtitle: {
    color: "#AAB6C8",
    fontSize: 12,
    marginTop: 5,
  },

  quickText: {
    flex: 1,
  },
});
