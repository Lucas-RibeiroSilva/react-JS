import React from "react";
import {View, Text, StyleSheet} from "react-native";

export default function App(){
  return(
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.titulo}>Meu app</Text>
        <Text style={styles.subtitulo}>Programação React Native</Text>
        <View style={styles.button}>
          <Text style={styles.textbutton}>Entre em contato</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e4e5e7ff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'

  },

  card:{
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 15,
    width: '80%',
    alignItems: 'center',
    shadowColor: "#000",
    borderColor: 'black',
    borderWidth: 1
  },
  titulo:{
    fontSize: 22,
    fontWeight: "bold",
    color: '#111',
    marginBottom: 10,
  },
  subtitulo:{
    fontSize: 16,
    color: '#222',
    textAlign: 'center',
    marginBottom: 20,
  },
  button:{
    backgroundColor:'#6ba8f1ff',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    borderColor: 'black',
    borderWidth: 1
  },
  textbutton:{
    color: '#1d1d1dff',
    fontWeight: '600',
  }

})
