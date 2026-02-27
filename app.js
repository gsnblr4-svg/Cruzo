// App.js
import { createUserWithEmailAndPassword } from "firebase/auth";
import { useEffect } from "react";
import { Text, View } from "react-native";
import { auth } from "./firebase";

export default function App() {
  useEffect(() => {
    createUserWithEmailAndPassword(auth, "test@example.com", "123456")
      .then(userCredential => console.log("User created:", userCredential.user))
      .catch(error => console.log("Error:", error.message));
  }, []);

  return (
    <View style={{ flex:1, justifyContent:'center', alignItems:'center' }}>
      <Text>Testing Firebase...</Text>
    </View>
  );
}