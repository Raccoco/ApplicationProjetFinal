import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View, Image } from 'react-native';

function Tache({titre, description, couleur, estFinie}){
  const [finie, setFinie] = useState(estFinie)

  return (
  //{ backgroundColor { fini ? 'grey' : 'white'} 
    <View style={styles.tache}> 
      <Text style={styles.tacheTitre}>{titre}</Text> <View style={[styles.tachePastille, {backgroundColor: couleur}]}></View>
      <Text style={styles.tacheDesc}>{desc}</Text>
    </View>
  )
}


export default function App() {

  const [darkMode, setDarkMode] = useState(false)

  return (
    <View style={styles.container}>
      <View style={styles.top}>
        <Image style={styles.titreCote}
          source={require('./assets/favicon.png')}
        />
        <Text style={styles.titreApp}>RemindHer</Text>
        <View style={styles.titreCote}/>
      </View>
      




      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f0f0',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },

  top: {
    width: '100%',
    height: 130,
    padding: 30,
    backgroundColor: 'white',
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',

    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 5.00,

elevation: 24,
  },

  titreApp: {
    fontSize: 30,
  },

  titreCote: {
    height: 35,
    width: 35,
  },
});