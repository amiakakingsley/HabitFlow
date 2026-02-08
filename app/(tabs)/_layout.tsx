import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

import { Tabs } from "expo-router";
export default function TabsLayout() {
  return (
    <Tabs screenOptions={{
      tabBarActiveTintColor: "#6200ee", 
      tabBarInactiveTintColor: "#6666",
      headerStyle: {backgroundColor: "f5f5f5", },headerTitleAlign: "center",
      headerShadowVisible: false,
      tabBarStyle: {
        backgroundColor: "#f5f5f5",
        borderTopWidth: 0,
        elevation: 0,
        shadowOpacity: 0
      }

      } }>
      
      <Tabs.Screen name="index" options={{
        title: "Todays Habits", 
        tabBarIcon: ({color, size }) => {
       return <MaterialCommunityIcons name="calendar-today" size={size} color={color} />
      }
    }}/>

      <Tabs.Screen name="streats" options={{
        title: "Streaks", 
        tabBarIcon: ({color, size }) => {
       return <MaterialCommunityIcons name="chart-line" size={size} color={color} />
      }
    }}/>

    <Tabs.Screen name="addHabit" options={{
        title: "Add New Habit", 
        tabBarIcon: ({color, size }) => {
       return <MaterialCommunityIcons name="plus-circle" size={size} color={color} />
      }
    }}/>
      
     
    
    </Tabs>
  );
}
