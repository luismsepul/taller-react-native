import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login React Native</Text>

      <TextInput
        style={styles.input}
        placeholder="Correo"
        onChangeText={setEmail}
      />

      <TextInput
        style={styles.input}
        placeholder="Contraseña"
        secureTextEntry
        onChangeText={setPass}
      />

      <Button
        title="Iniciar sesión"
        onPress={() => {
          console.log("Email:", email);
          console.log("Pass:", pass);
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: "center" },
  input: { borderWidth: 1, padding: 10, marginVertical: 10 },
  title: { fontSize: 22, marginBottom: 20 },
});
