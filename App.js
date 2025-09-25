import React from "react";
import { View, Text, Image, TouchableOpacity, Linking, StyleSheet, ScrollView } from "react-native";

export default function App() {
  const student = {
    name: "Lina Maria Castaño",
    bio: "Estudiante de Ingenieria Informatica, apasionada por los kdramas, música y webtoon.",
    photo: require("./assets/foto.jpeg"),
    songs: [
      { title: "Circus", url: "https://youtu.be/lVhJ_A8XUgc?si=cGocXl4oDq049jO5" },
      { title: "FANCY", url: "https://youtu.be/kOHB85vDuow?si=pTxvkCUeS31_Nyp5" },
    ],
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image source={student.photo} style={styles.photo} />
      <Text style={styles.title}>{student.name}</Text>
      <Text style={styles.bio}>{student.bio}</Text>

      {student.songs.map((song, index) => (
        <TouchableOpacity
          key={index}
          style={styles.button}
          onPress={() => Linking.openURL(song.url)}
        >
          <Text style={styles.buttonText}>🎵 Escuchar {song.title}</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#EADCF8", 
  },
  photo: {
    width: 200,
    height: 200,
    borderRadius: 100,
    marginBottom: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#4B0082",
  },
  bio: {
    fontSize: 17,
    textAlign: "center",
    marginBottom: 21,
    color: "#333",
  },
  button: {
    backgroundColor: "#6A0DAD", 
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 25,
    marginVertical: 8,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3, // Sombra en Android
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
    textTransform: "uppercase",
  },
});
