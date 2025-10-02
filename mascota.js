import React, { useEffect, useState } from "react";
import { View, Text, TextInput, Button, Image, FlatList, TouchableOpacity, StyleSheet } from "react-native";
import * as ImagePicker from 'expo-image-picker';

export default function Mascotas() {
  const [publicaciones, setPublicaciones] = useState([]);
  const [comentario, setComentario] = useState("");
  const [imagen, setImagen] = useState(null);
  const [mensaje, setMensaje] = useState("");

  const cargarFeed = async () => {
    try {
      const res = await fetch("http://localhost:5000/feed");
      const data = await res.json();
      setPublicaciones(data);
    } catch (err) {
      setPublicaciones([]);
    }
  };

  useEffect(() => {
    cargarFeed();
  }, []);

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 1,
    });
    if (!result.cancelled) {
      setImagen(result.assets[0].uri);
    }
  };

  const handleSubmit = async () => {
    if (!imagen || !comentario) {
      setMensaje("Faltan datos");
      return;
    }
    const formData = new FormData();
    formData.append("imagen", {
      uri: imagen,
      name: "foto.jpg",
      type: "image/jpeg"
    });
    formData.append("comentario", comentario);

    try {
      const res = await fetch('http://localhost:5000/upload', {
        method: 'POST',
        body: formData,
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      const data = await res.json();
      if (data.ok) {
        setMensaje("¡Publicación subida!");
        setImagen(null);
        setComentario("");
        cargarFeed();
      } else {
        setMensaje(data.error || "Error al subir la publicación");
      }
    } catch (err) {
      setMensaje("Error de conexión con el servidor");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>🐾 Sube tus mascotas</Text>
      <Button title="Elegir imagen" onPress={pickImage} />
      {imagen && <Image source={{ uri: imagen }} style={{ width: 200, height: 200 }} />}
      <TextInput
        placeholder="Comentario"
        value={comentario}
        onChangeText={setComentario}
        style={styles.input}
      />
      <Button title="Subir" onPress={handleSubmit} />
      <Text>{mensaje}</Text>

      <Text style={styles.titulo}>🎀 Feed 🎀</Text>
      <FlatList
        data={publicaciones}
        keyExtractor={item => item._id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.imagen }} style={{ width: 200, height: 200 }} />
            <Text>{item.comentario}</Text>
          </View>
        )}
        ListEmptyComponent={<Text>No hay publicaciones aún.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  titulo: { fontSize: 22, fontWeight: 'bold', marginVertical: 10 },
  input: { borderWidth: 1, borderColor: '#ccc', marginVertical: 10, padding: 8, borderRadius: 5 },
  card: { marginVertical: 10, padding: 10, backgroundColor: '#eee', borderRadius: 8 }
});