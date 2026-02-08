import { DATABASE_ID, databases, HABIT_COLLECTION_ID } from "@/lib/appwrite";
import { useAuth } from "@/lib/auth-context";
import { useRouter } from "expo-router";
import { useState } from "react";
import { StyleSheet, View } from "react-native";
import { ID } from "react-native-appwrite";

import { Button, SegmentedButtons, Text, TextInput, useTheme } from "react-native-paper";

const FREQUENCY = ["Daily", "Weekly", "Monthly"] as const;
type Frequency = (typeof FREQUENCY)[number];

export default function AddHabitScreen() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [frequency, setFrequency] = useState<Frequency>("Daily");

  const router = useRouter();
  const [error, setError] = useState<string | undefined>();
  const { user } = useAuth();
  const theme = useTheme();

  const handleSubmit = async () => {
    if (!user) return;
  try {
  await databases.createDocument(
      DATABASE_ID,
      HABIT_COLLECTION_ID,
      ID.unique(),
      {
        user_id: user.$id,
        title,
        description,
        frequency,
        streak_count: 0,
        last_completed: new Date().toISOString(),
        created_at: new Date().toISOString()
      }
    );

    router.back();
    // Optional: clear form
    setTitle("");
    setDescription("");
    setFrequency("Daily");


  } catch (error) {
    if(error instanceof Error){
      setError(error.message);
    }
  }
 
    
  };

   return (
    <View style={styles.container}>
      <TextInput
        label="Title"
        mode="outlined"
        value={title}
        onChangeText={setTitle}
        style={styles.input}
      />

      <TextInput
        label="Description"
        mode="outlined"
        value={description}
        onChangeText={setDescription}
        style={styles.input}
      />

      <View style={styles.frequencyContainer}>
        <SegmentedButtons
          value={frequency}
          onValueChange={(value) => setFrequency(value as Frequency)}
          buttons={FREQUENCY.map((freq) => ({
            value: freq,
            label: freq.charAt(0).toUpperCase() + freq.slice(1),
          }))}
        />
      </View>

      <Button
        onPress={handleSubmit}
        disabled={!title || !description}
        mode="contained"
      >
        Add Habit
      </Button>

      {error && <Text style={{color: theme.colors.error}}> </Text>}
    </View>
 
        )

        }
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 16,
    backgroundColor: "#f5f5f5",
  },
  frequencyContainer: {
    marginBottom: 24,
  },
  input: {
    marginBottom: 16,
  },
});
  