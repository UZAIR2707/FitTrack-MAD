import { Ionicons } from "@expo/vector-icons";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

const weeklyPlan = [
  { day: "Monday", workout: "Chest & Triceps", exercises: 6 },
  { day: "Tuesday", workout: "Back & Biceps", exercises: 6 },
  { day: "Wednesday", workout: "Legs", exercises: 5 },
  { day: "Thursday", workout: "Shoulders", exercises: 4 },
  { day: "Friday", workout: "Chest & Triceps", exercises: 6 },
  { day: "Saturday", workout: "Back & Biceps", exercises: 6 },
  { day: "Sunday", workout: "Rest Day", exercises: 0 },
];

export default function Planner() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.heading}>Workout Planner</Text>
        <Text style={styles.subtitle}>Plan your weekly workout routine</Text>
      </View>

      <View style={styles.summaryCard}>
        <View>
          <Text style={styles.summaryLabel}>YOUR WEEKLY ROUTINE</Text>
          <Text style={styles.summaryTitle}>6 Workout Days</Text>
          <Text style={styles.summarySubtitle}>
            Stay consistent, stay stronger.
          </Text>
        </View>

        <View style={styles.summaryIcon}>
          <Ionicons name="calendar-outline" size={30} color="#B9F36B" />
        </View>
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>WEEKLY SCHEDULE</Text>
        <Text style={styles.sectionCount}>7 Days</Text>
      </View>

      {weeklyPlan.map((item, index) => (
        <View style={styles.dayCard} key={item.day}>
          <View style={styles.dayNumber}>
            <Text style={styles.dayNumberText}>
              {String(index + 1).padStart(2, "0")}
            </Text>
          </View>

          <View style={styles.dayInfo}>
            <Text style={styles.dayName}>{item.day}</Text>
            <Text
              style={[
                styles.workoutName,
                item.exercises === 0 && styles.restText,
              ]}
            >
              {item.workout}
            </Text>

            {item.exercises > 0 && (
              <Text style={styles.exerciseInfo}>
                {item.exercises} Exercises
              </Text>
            )}
          </View>

          <View
            style={[styles.statusIcon, item.exercises === 0 && styles.restIcon]}
          >
            <Ionicons
              name={item.exercises === 0 ? "bed-outline" : "barbell-outline"}
              size={21}
              color="#B9F36B"
            />
          </View>
        </View>
      ))}

      <Pressable style={styles.editButton}>
        <Ionicons name="create-outline" size={21} color="#101827" />
        <Text style={styles.editButtonText}>Edit Workout Plan</Text>
      </Pressable>

      <Text style={styles.note}>
        Your workout split is organized by weekdays.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#101827",
    paddingHorizontal: 20,
  },
  header: {
    marginTop: 24,
    marginBottom: 22,
  },
  heading: {
    color: "#FFFFFF",
    fontSize: 25,
    fontWeight: "bold",
  },
  subtitle: {
    color: "#AAB6C8",
    fontSize: 14,
    marginTop: 7,
  },
  summaryCard: {
    backgroundColor: "#1C293B",
    borderRadius: 15,
    padding: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 28,
  },
  summaryLabel: {
    color: "#B9F36B",
    fontSize: 11,
    fontWeight: "bold",
    letterSpacing: 1,
  },
  summaryTitle: {
    color: "#FFFFFF",
    fontSize: 21,
    fontWeight: "bold",
    marginTop: 9,
  },
  summarySubtitle: {
    color: "#AAB6C8",
    fontSize: 12,
    marginTop: 5,
  },
  summaryIcon: {
    backgroundColor: "#293B3A",
    padding: 14,
    borderRadius: 13,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  sectionTitle: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "bold",
    letterSpacing: 1,
  },
  sectionCount: {
    color: "#B9F36B",
    fontSize: 12,
  },
  dayCard: {
    backgroundColor: "#1C293B",
    borderRadius: 13,
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  dayNumber: {
    width: 42,
    height: 42,
    borderRadius: 11,
    backgroundColor: "#293B3A",
    justifyContent: "center",
    alignItems: "center",
  },
  dayNumberText: {
    color: "#B9F36B",
    fontSize: 14,
    fontWeight: "bold",
  },
  dayInfo: {
    flex: 1,
    marginLeft: 13,
  },
  dayName: {
    color: "#AAB6C8",
    fontSize: 12,
    marginBottom: 4,
  },
  workoutName: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "bold",
  },
  restText: {
    color: "#B9F36B",
  },
  exerciseInfo: {
    color: "#AAB6C8",
    fontSize: 11,
    marginTop: 5,
  },
  statusIcon: {
    padding: 9,
    borderRadius: 10,
    backgroundColor: "#293B3A",
  },
  restIcon: {
    backgroundColor: "#293B3A",
  },
  editButton: {
    backgroundColor: "#B9F36B",
    padding: 15,
    borderRadius: 12,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 8,
  },
  editButtonText: {
    color: "#101827",
    fontSize: 14,
    fontWeight: "bold",
    marginLeft: 8,
  },
  note: {
    color: "#AAB6C8",
    fontSize: 11,
    textAlign: "center",
    marginTop: 16,
    marginBottom: 30,
  },
});
