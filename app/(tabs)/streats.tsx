import { useAuth } from "@/lib/auth-context";
import { StyleSheet, Text, View } from "react-native";
import { Button } from "react-native-paper";

export default function Streaks(){

    const {signOut } = useAuth();
    return <View>
        <Text>this is the default screen</Text> 
      <Button mode="text" onPress={signOut} icon={"logout"}>sign Out</Button>
     
    </View>
}

const style = StyleSheet.create({
  View: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
  },

  navButton: {
    width: 100, 
        height: 20, 
        borderRadius: 8, 
        textAlign: "center", 
        backgroundColor: "blue"
  }
})