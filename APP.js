import React, { useState } from "react";
import { View, Text, Button, StyleSheet } from "react-native";
import * as Speech from "expo-speech";

export default function App() {
  const [reply, setReply] = useState("");

  const handlePress = () => {
    let responses = [
      "Arre bhai, kya haal hai?",
      "Bhaisahab AI present hai!",
      "Chill maro, life set hai!",
      "Bollywood style mein bolo: picture abhi baaki hai!"
    ];
    let randomReply = responses[Math.floor(Math.random() * responses.length)];
    setReply(randomReply);
    Speech.speak(randomReply, { language: "hi-IN" });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🎤 Bhaisahab AI Assistant</Text>
      <Button title="Bolo Bhaisahab!" onPress={handlePress} />
      <Text style={styles.reply}>{reply}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
  reply: { fontSize: 20, marginTop: 20, textAlign: "center" }
});
