import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View, Image, Button, Modal, TouchableOpacity, TouchableHighlight } from 'react-native';
import products from './data/color.json'; //https://jsonlint.com/datasets/colors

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

  const [formOuvert, setFormOuvert] = useState(false)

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
      
      <View style={styles.body}>
        <TouchableHighlight
          style={darkMode ? [styles.touchHigBtn, styles.touchHigBtnDark] : styles.touchHigBtn}
          underlayColor={darkMode ? 'white' : 'grey'}
          onPress={() => setFormOuvert(true)} >
          <Text style={[darkMode ? {color:'white'} : {color:'black'}, {fontSize: 18}]}>Ajouter une tâche</Text>
        </TouchableHighlight>

        <View><Text>Tags déroulants Ici</Text></View>
        <Text>Tâches Ici</Text>
      </View>

      <Modal visible = {formOuvert} animationType={"slide"}>
        <View style = {darkMode? [styles.addModale, styles.addModaleDark] : styles.addModale}>
          <Text style = {{fontSize: 22, fontWeight:'bold'}}>Nouvelle tâche</Text>
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.saisie}
              placeholder="Saisir un titre"
              onChangeText={(valeur) => setTitre(valeur)}
              value={titre}
            />
            <TextInput
              style={styles.saisie}
              placeholder="Saisir une description"
              onChangeText={(valeur) => setDescription(valeur)}
              value={desc}
            />
          </View>
          <View style={styles.buttonContainer}>
              <Button title='Annuler' onPress={()=>setFormOuvert(false)}/>
              <Button
                title="Ajouter"
                onPress={() => {
                if (title.trim() !== "") {
                  submitArticle();
                } else {
                  alert("Veuillez saisir un titre !");
                }
                if (desc.trim() !== "") {
                  submitArticle();
                } else {
                  alert("Veuillez saisir une description !");
                }
                }}
              />
            </View>
        </View>
      </Modal>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({

  /* le tout */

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


  /* le haut */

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


  /* le body */

  body: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
    gap: 20,
    marginTop: 18,
  },

  touchHigBtn: {
    backgroundColor: 'white',
    minWidth: '95%',
    padding: 15,
    alignItems: 'center',
    borderRadius: 10,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    shadowOffset: {
      height: 3,
    },
  },

  touchHigBtnDark: {
    backgroundColor: '#282828',
  },


  /* la modale */

  addModale: {
    flex : 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap : 10,
    backgroundColor : '#f0f0f0',
  },

  addModaleDark: {
    backgroundColor : '#101010',
  },

});