import {
  client,
  DATABASE_ID,
  databases,
  HABIT_COLLECTION_ID,
} from "@/lib/appwrite";
import { useAuth } from "@/lib/auth-context";
import { Habit } from "@/types/database.type";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import React, { useEffect, useRef, useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { Query } from "react-native-appwrite";
import { Swipeable } from "react-native-gesture-handler";
import { Button, Surface, Text } from "react-native-paper";

export default function index() {
  const { signOut, user } = useAuth();
  const [habits, setHabits] = useState<Habit[]>([]);

  const swipperAbleRefs = useRef<{ [key: string]: Swipeable | null }>({});

  const fetchHabits = async () => {
    try {
      const response = await databases.listDocuments<Habit>(
        DATABASE_ID,
        HABIT_COLLECTION_ID,
        [Query.equal("user_id", user?.$id ?? "")],
      );
      console.log(response.documents);

      setHabits(response.documents);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (!user) return;

    const channel = `databases.${DATABASE_ID}.collections.${HABIT_COLLECTION_ID}.documents`;

    const habitsSubscription = client.subscribe([channel], (response: any) => {
      if (
        response.events.some(
          (event: string) =>
            event.endsWith(".create") ||
            event.endsWith(".update") ||
            event.endsWith(".delete"),
        )
      ) {
        fetchHabits();
      }
    });
    fetchHabits();

    return () => {
      habitsSubscription();
    };
  }, [user]);

  const HandledeleteHabit = async (habitId: string) => {
    try {
      await databases.deleteDocument(DATABASE_ID, HABIT_COLLECTION_ID, habitId);
    } catch (error) {
      console.error("Error deleting habit:", error);
    }
  };

  const renderRightActions = () => {
    return (
      <View style={style.swipActionRight}>
        <MaterialCommunityIcons
          name="check-circle-outline"
          size={32}
          color={"#fff"}
        />
      </View>
    );
  };

  const renderLeftActions = () => {
    return (
      <View style={style.swipActionLeft}>
        <MaterialCommunityIcons
          name="trash-can-outline"
          size={32}
          color={"#fff"}
        />
      </View>
    );
  };

  return (
    <View style={style.container}>
      <View style={style.header}>
        <Text variant="headlineSmall">Todays Habits:</Text>
        <Button mode="text" onPress={signOut} icon="logout">
          Sign Out
        </Button>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {habits.length === 0 ? (
          <View style={style.emptyState}>
            <Text style={style.emptyStateText}>No habits found.</Text>
          </View>
        ) : (
          habits.map((habit) => (
            <Swipeable
              ref={(ref) => {
                if (ref) swipperAbleRefs.current[habit.$id] = ref;
              }}
              key={habit.$id}
              overshootLeft={false}
              overshootRight={false}
              renderRightActions={renderRightActions}
              renderLeftActions={renderLeftActions}
              onSwipeableOpen={(direction) => {
                if (direction === "left") {
                  HandledeleteHabit(habit.$id);
                }

                swipperAbleRefs.current[habit.$id]?.close();
              }}
            >
              <Surface key={habit.$id} style={style.card} elevation={0}>
                <View>
                  <View style={style.cardContent}>
                    <Text style={style.cardTitle}>{habit.title}</Text>

                    <Text style={style.cardDescription}>
                      {habit.description}
                    </Text>

                    <View style={style.cardFooter}>
                      <View style={style.streakBadge}>
                        <MaterialCommunityIcons
                          name="fire"
                          size={18}
                          color="#ff9800"
                        />
                        <Text style={style.streakText}>
                          Streak: {habit.streak_count} days
                        </Text>
                      </View>

                      <View style={style.frequencyBadge}>
                        <Text style={style.frequencyText}>
                          Frequency:{" "}
                          {habit.frequency.charAt(0).toUpperCase() +
                            habit.frequency.slice(1)}
                        </Text>
                      </View>
                    </View>
                  </View>
                </View>
              </Surface>
            </Swipeable>
          ))
        )}
      </ScrollView>
    </View>
  );
}

const style = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#f5f5f5",
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 16,
  },

  card: {
    marginBottom: 18,
    borderRadius: 19,
    backgroundColor: "#f7f2fa",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },

  cardContent: {
    padding: 16,
  },

  cardTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 8,
    color: "#22223B",
  },
  cardDescription: {
    fontSize: 15,
    color: "#6c6c80",
    marginBottom: 12,
  },

  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  streakBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff3e0",
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 12,
  },

  streakText: {
    marginLeft: 6,
    color: "#ff9800",
    fontWeight: "600",
    fontSize: 14,
  },

  frequencyBadge: {
    backgroundColor: "#ede7f6",
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderRadius: 12,
  },

  frequencyText: {
    color: "#7c4dff",
    fontWeight: "600",
    fontSize: 14,
  },

  emptyState: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 50,
  },

  emptyStateText: {
    fontSize: 18,
    color: "#999",
  },

  navButton: {
    width: 100,
    height: 20,
    borderRadius: 8,
    textAlign: "center",
    backgroundColor: "blue",
  },

  swipActionRight: {
    backgroundColor: "#4caf50",
    justifyContent: "center",
    alignItems: "center",
    flex: 1,
    marginBottom: 18,
    marginTop: 2,
    paddingRight: 16,
    borderRadius: 19,
  },

  swipActionLeft: {
    backgroundColor: "#f44336",
    justifyContent: "center",
    alignItems: "center",
    flex: 1,
    marginBottom: 18,
    marginTop: 2,
    paddingLeft: 16,
    borderRadius: 19,
  },
});
