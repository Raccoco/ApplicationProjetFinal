import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

function Tache({titre, description, couleur, estFinie}){
  const [finie, setFinie] = useState(estFinie)

  return (
  //{fini ? backgroundColor = grey : bcakgroundColor = white} 
    <View style={styles.tache}> 
      <Text style={styles.tacheTitre}>{titre}</Text>
    </View>
  )
}


export default function App() {

  return (
    <View style={styles.container}>
      <Text style={styles.titreApp}>Remind-her</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },

  titreApp: {
    fontSize: 30,
  }
});