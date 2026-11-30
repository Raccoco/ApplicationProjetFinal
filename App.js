import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';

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

  const [darkMode, setDarkMode] = useState(true)

  const [formOuvert, setFormOuvert] = useState(true)

  return (
    <View style={darkMode ? [styles.container, styles.mainDark] : styles.container }>
      <View style={darkMode ? [styles.top, styles.topDark] : styles.top}>
        <TouchableOpacity onPress={() => setDarkMode(!darkMode)} >
          <Image style={styles.titreCote}
            source={require('./assets/favicon.png')}
          />
        </TouchableOpacity>
        <Text style={darkMode ? [styles.titreApp, styles.titreAppDark] : styles.titreApp}>RemindHer</Text>
        <View style={styles.titreCote}/>
      </View>
      
      <TouchableHighlight
        onPress={() => deleteArticle(index)}
      >
        Ajouter une tâche
      </TouchableHighlight>


      <Modal visible = {formOuvert} animationType={"slide"}>
        <View style = {styles.addModale}>
          <Text style = {{fontSize: 22, fontWeight:'bold'}}>Titre de la modale</Text>
          <Text>Info de la modale</Text>
          <Button title='Annuler' onPress={()=>setFormOuvert(false)}/>
        </View>
      </Modal>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f0f0',
    color: 'black',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },

  mainDark: {
    backgroundColor: '#101010',
    color: 'white',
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
    shadowRadius: 5,
  },

  topDark: {
    backgroundColor: 'black',
    shadowColor: "#ffffff",
  },

  titreApp: {
    fontSize: 30,
    color: 'black',
  },

  titreAppDark: {
    color: 'white',
  },

  titreCote: {
    height: 35,
    width: 35,
  },
  
  addModale: {
    flex : 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap : 10,
    borderRadius : 10,
    borderWidth : 1,
    backgroundColor : '#f0f0f0',
  },

  addModaleDark: {
    
  },

});