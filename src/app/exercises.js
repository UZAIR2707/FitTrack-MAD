import { Ionicons } from "@expo/vector-icons";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

const exerciseGroups = [
  {
    muscle: "Chest",
    icon: "fitness-outline",
    exercises: ["Bench Press", "Incline Dumbbell Press", "Pec Deck Fly"],
  },
  {
    muscle: "Back",
    icon: "barbell-outline",
    exercises: ["Lat Pulldown", "Seated Cable Row", "Deadlift"],
  },
  {
    muscle: "Shoulders",
    icon: "body-outline",
    exercises: ["Shoulder Press", "Lateral Raises", "Front Raises"],
  },
  {
    muscle: "Biceps",
    icon: "fitness-outline",
    exercises: ["Dumbbell Curl", "Hammer Curl"],
  },
  {
    muscle: "Triceps",
    icon: "fitness-outline",
    exercises: ["Triceps Pushdown", "Overhead Extension"],
  },
  {
    muscle: "Legs",
    icon: "walk-outline",
    exercises: ["Squats", "Leg Press", "Leg Extension"],
  },
  {
    muscle: "Abs",
    icon: "body-outline",
    exercises: ["Crunches", "Leg Raises", "Plank"],
  },
];

export default function Exercises() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.heading}>Exercise Library</Text>
        <Text style={styles.subtitle}>Explore exercises by muscle group</Text>
      </View>

      <Pressable style={styles.searchBox}>
        <Ionicons name="search-outline" size={21} color="#AAB6C8" />
        <Text style={styles.searchText}>Search exercises...</Text>
      </Pressable>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>MUSCLE GROUPS</Text>
        <Text style={styles.count}>7 Groups</Text>
      </View>

      {exerciseGroups.map((group) => (
        <View style={styles.groupCard} key={group.muscle}>
          <View style={styles.groupHeader}>
            <View style={styles.iconContainer}>
              <Ionicons name={group.icon} size={23} color="#B9F36B" />
            </View>

            <View style={styles.groupInfo}>
              <Text style={styles.groupTitle}>{group.muscle}</Text>
              <Text style={styles.exerciseCount}>
                {group.exercises.length} Exercises
              </Text>
            </View>

            <Ionicons name="chevron-forward" size={20} color="#AAB6C8" />
          </View>

          <View style={styles.exerciseList}>
            {group.exercises.map((exercise) => (
              <View style={styles.exerciseItem} key={exercise}>
                <View style={styles.dot} />
                <Text style={styles.exerciseName}>{exercise}</Text>
              </View>
            ))}
          </View>
        </View>
      ))}

      <Pressable style={styles.addButton}>
        <Ionicons name="add-circle-outline" size={22} color="#101827" />
        <Text style={styles.addButtonText}>Add Custom Exercise</Text>
      </Pressable>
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
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1C293B",
    padding: 15,
    borderRadius: 12,
    marginBottom: 27,
  },
  searchText: {
    color: "#AAB6C8",
    fontSize: 14,
    marginLeft: 10,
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
  count: {
    color: "#B9F36B",
    fontSize: 12,
  },
  groupCard: {
    backgroundColor: "#1C293B",
    borderRadius: 14,
    padding: 16,
    marginBottom: 14,
  },
  groupHeader: {
    flexDirection: "row",
    alignItems: "center",
  },
  iconContainer: {
    width: 43,
    height: 43,
    borderRadius: 12,
    backgroundColor: "#293B3A",
    justifyContent: "center",
    alignItems: "center",
  },
  groupInfo: {
    flex: 1,
    marginLeft: 13,
  },
  groupTitle: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
  exerciseCount: {
    color: "#AAB6C8",
    fontSize: 12,
    marginTop: 4,
  },
  exerciseList: {
    borderTopWidth: 1,
    borderTopColor: "#344256",
    marginTop: 14,
    paddingTop: 10,
  },
  exerciseItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 7,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#B9F36B",
    marginRight: 11,
  },
  exerciseName: {
    color: "#D1D8E2",
    fontSize: 13,
  },
  addButton: {
    flexDirection: "row",
    backgroundColor: "#B9F36B",
    padding: 15,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 5,
    marginBottom: 30,
  },
  addButtonText: {
    color: "#101827",
    fontSize: 14,
    fontWeight: "bold",
    marginLeft: 8,
  },
});
