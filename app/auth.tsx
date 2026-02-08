import { useAuth } from "@/lib/auth-context";
import { useRouter } from "expo-router";
import { useState } from "react";
import { KeyboardAvoidingView, Platform, StyleSheet, View } from "react-native";
import { Button, Text, TextInput } from "react-native-paper";
export default function AuthScreen(){

    const [email, setEmail] = useState<string>("");
    const [password,  setPassword] = useState<string>("");
    const [isSignup, setIsSignup] = useState<boolean>(true);  
    const [error, setError] = useState<string | null>("");

    const router = useRouter();

    const {signIn, signUp} = useAuth();

    const handleAuth = async () => {
        if(!email || !password){
            setError("Email and Password are required.");
            return ;
        }

         if(email.indexOf("@" ) === -1){
            setError("Please enter a valid email address.");
            return ;
        }

        if(password.length < 6){
            setError("Password must be at least 6 characters long.");
            return ;
        }

        setError(null);

        if(isSignup){
          const error  = await signUp(email, password);
          if(error){
            setError(error);
            return;
          }
        }
        else{
            const error = await signIn(email, password);
            if(error){
                setError(error);
                return;
            }

        }

    
    };

    const handleSwitchMode = () => {
        setIsSignup((prev) => !prev);
    }

    return (
        <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.container}>
        <View style={styles.content} >
            <Text style={styles.title} variant="headlineMedium">
            {" "}
            
            {isSignup ? "Create account" : "Sign in"}</Text>

            <TextInput
        label="Email"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
        mode="outlined"
        />

            
            <TextInput
            label="Password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            mode="outlined"
            />
            {error ? <Text style={{ color: "red", textAlign: "center", marginTop: 8 }}>{error}</Text> : null}


            <Button mode="contained" style={styles.button} onPress={handleAuth}>{isSignup ? "Sign up" : "Sign in"}</Button>

            <Button mode="text" onPress={handleSwitchMode} style={styles.switchModeButton}>{isSignup ? "Already have an Account? Sign IN" : "Don't have an Account? Sign UP"}</Button>

        </View>
    </KeyboardAvoidingView>

    ); }

    const styles = StyleSheet.create({
        container: {
            flex: 1,       
            backgroundColor: '#f5f5f5',
        },

         content: {
           flex: 1,
           padding: 16,
           justifyContent: 'center',
           },

        title: {
            fontSize: 24,
            fontWeight: 'bold',
            textAlign: 'center',
            marginBottom: 24,
        },

         input: {
            marginBottom: 14,
           
        },

        button: {
            marginTop: 8,
            textAlign: 'center'
        },

        switchModeButton:{
              marginTop: 16,
        }

    })