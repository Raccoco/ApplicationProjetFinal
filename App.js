import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View, Image, Modal, TouchableOpacity, TouchableHighlight, TextInput, Pressable, FlatList } from 'react-native';
import colors from './data/color.json'; //https://jsonlint.com/datasets/colors

const taches = [
  {titre: 'Yo', description: 'ici desc', couleurIcon: '#A200FF', estFinie: false},
  {titre: 'Yo', description: 'ici desc', couleurIcon: '#A200FF', estFinie: false},
  {titre: 'Yo', description: 'ici desc', couleurIcon: '#A200FF', estFinie: false},
  {titre: 'Yo', description: 'ici desc', couleurIcon: '#A200FF', estFinie: false},
  {titre: 'Yo', description: 'ici desc', couleurIcon: '#A200FF', estFinie: false},
  {titre: 'Yo', description: 'ici desc', couleurIcon: '#A200FF', estFinie: false},

]

function Tache({titre, description, couleurIcon, estFinie}){
  const [finie, setFinie] = useState(estFinie)
  const [darkMode, setDarkMode] = useState(false)
  
  return (
    <View style={darkMode? [styles.tacheBox, styles.tacheBoxDark] : styles.tacheBox}>
      <View style={styles.tacheTop}>
        <Text style={[[darkMode ? {color:'#ffffff'} : {color:'#000000'}], {fontSize: 35}]}>{titre}</Text>
        <View style={[styles.iconeCarre, {backgroundColor: {couleurIcon}}]}></View>
      </View>
      <View style={{backgroundColor: '#8f8f8f', height: 1, width: 360, marginVertical: 10}}></View>
      <Text style={[[darkMode ? {color:'#ffffff'} : {color:'#000000'}], {height: 80, justifyContent: 'flex-start'}]}>{description}</Text>
      <TouchableOpacity onPress={()=>setFinie(!finie)}  >
        <Text style={{ color: "#8f8f8f", fontSize: 15}}>[ Marquer comme {estFinie ? 'inachevé' : 'fini'} ]</Text>
      </TouchableOpacity>
    </View>
  )  
}


export default function App() {

  const [darkMode, setDarkMode] = useState(false)
  const [formOuvert, setFormOuvert] = useState(false)
  const [title, setTitle] = useState('')
  const [desc, setDescription] = useState('')
  const [pressedColor, setPressedColor] = useState('#0000FF')
  const [filter, setFilter] = useState('All')

  const renderItem = ({item}) => (
    <Tache
      titre={item.titre}
      description={item.description}
      couleurIcon={item.couleurIcon}
      estFinie={item.estFinie}
    />
  );

  return (
    <View style={darkMode ? [styles.container, styles.mainDark] : styles.container }>
      <View style={darkMode ? [styles.top, styles.topDark] : styles.top}>
        <TouchableOpacity onPress={() => setDarkMode(!darkMode)} >
          <Image style={styles.iconeCarre}
            source={require('./assets/favicon.png')}
          />
        </TouchableOpacity>
        <Text style={darkMode ? [styles.titreApp, styles.titreAppDark] : styles.titreApp}>RemindHer</Text>
        <View style={styles.iconeCarre}/>
      </View>
      
      <View style={styles.body}>
        <TouchableHighlight
          style={darkMode ? [styles.touchHigBtn, styles.touchHigBtnDark] : styles.touchHigBtn}
          underlayColor='grey'
          onPress={() => setFormOuvert(true)} >
          <Text style={[darkMode ? {color:'white'} : {color:'black'}, {fontSize: 18}]}>Ajouter une tâche</Text>
        </TouchableHighlight>

        <View style={styles.colorsContainer}>
          {colors.colors.map((filtre) => (
            <View key={filtre.id} style={[styles.iconeCarre, {backgroundColor: filtre.hex}]}>
              <Pressable onPress={() => setFilter(filtre.name)}>
                <Text style={[[darkMode ? {color:'#000000'} : {color:'#ffffff'}], {fontSize: 39, fontWeight: 'bold', left: 4}]}>{filter == filtre.name ? '⛌' : ' '}</Text>
              </Pressable>
            </View>
            ))}
          <View style={[styles.iconeCarre, {backgroundColor: 'grey'}]}>
              <Pressable onPress={() => setFilter('All')}>
                <Text style={[[darkMode ? {color:'#000000'} : {color:'#ffffff'}], {fontSize: 39, fontWeight: 'bold', left: 4}]}>{filter == 'All' ? '⛌' : ' '}</Text>
              </Pressable>
          </View>  
        </View>

        <View style={{bottom: 0}}>
          <FlatList
            data={taches}
            renderItem={renderItem}
            keyExtractor={item => item.id}
            style={{gap: 10, maxHeight: 600}}
            showsVerticalScrollIndicator={true}
            showsHorizontalScrollIndicator={true}
          />
        </View>

          {/*
        <View style={darkMode? [styles.tacheBox, styles.tacheBoxDark] : styles.tacheBox}>
          <View style={styles.tacheTop}>
            <Text style={[[darkMode ? {color:'#ffffff'} : {color:'#000000'}], {fontSize: 35}]}>Titre</Text>
            <View style={[styles.iconeCarre, {backgroundColor: 'black'}]}></View>
          </View>
          <View style={{backgroundColor: '#8f8f8f', height: 1, width: 360, marginVertical: 10}}></View>
          <Text style={[[darkMode ? {color:'#ffffff'} : {color:'#000000'}], {height: 80}]}>Youyguyezeuihfnuhezfnyfhighhhhhhhhhhuiiiiiiiiiiiiiiiiiiiifnhrhrennuergyuegbvvnggneirfizgbuyrfhnzbghuzrbgnnyfhfnhrhrennuergyuegbvvnggneirfizgbeeeeeeeeeeeeeeeeeeeeeeeeijojhjsguybgbgyugygugnygfvgyhueem</Text>
          <TouchableOpacity onPress={()=>setDispo(!dispo)}  >
            <Text style={{ color: "#8f8f8f", fontSize: 15}}>[ Marquer comme fini ]</Text>
          </TouchableOpacity>
        </View>
        */}

      </View>

      <Modal visible = {formOuvert} animationType={"slide"}>
        <View style = {darkMode? [styles.addModale, styles.addModaleDark] : styles.addModale}>
          <Text style = {[[darkMode ? {color:'#f0f0f0'} : {color:'#101010'}], {fontSize: 22, fontWeight:'bold', marginBottom: 20}]}>Nouvelle tâche</Text>
          <View style={styles.inputContainer}>
            <TextInput
              style={darkMode? [styles.saisie, styles.saisieDark] : styles.saisie}
              placeholder="Saisir un titre"
              placeholderTextColor={darkMode? '#b0b0b0' : '#575757'}
              onChangeText={(valeur) => setTitle(valeur)}
              value={title}
            />
            <TextInput
              style={[[darkMode? [styles.saisie, styles.saisieDark] : styles.saisie], { height: 100 }]}
              placeholder="Saisir une description (facultatif)"
              placeholderTextColor={darkMode? '#b0b0b0' : '#575757'}
              onChangeText={(valeur) => setDescription(valeur)}
              value={desc}
              minLength={5}
            />
            <View style={styles.colorsContainer}>
              {colors.colors.map((color) => (
                <View key={color.id} style={[styles.colorIcone, {backgroundColor: color.hex}]}>
                  <Pressable onPress={() => setPressedColor(color.hex)}>
                  <Text style={[[darkMode ? {color:'#000000'} : {color:'#ffffff'}], {fontSize: 39, fontWeight: 'bold'}]}>{pressedColor == color.hex ? '⛌' : ' '}</Text>
                  </Pressable>
                </View>
              ))}
            </View>
          </View>
          <View style={styles.buttonContainer}>
              <TouchableOpacity 
              style={darkMode? [styles.btnAnnuler, styles.btnAnnulerDark] : styles.btnAnnuler} onPress={()=>setFormOuvert(false)}>
                <Text>Annuler</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={darkMode? [styles.btnValider, styles.btnValiderDark] : styles.btnValider}
                onPress={() => {
                if (title.trim() !== "") {
                  //submitArticle();
                  setFormOuvert(false)
                } else {
                  alert("Le champ du titre vide !");
                }                
                }}>
                  <Text>Ajouter</Text>
                </TouchableOpacity>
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

  iconeCarre: {
    height: 35,
    width: 35,
    borderRadius: 10,
  },


  /* le body */

  body: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
    gap: 20,
    marginTop: 18,
    width: '100%'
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
    padding: 30,
  },

  addModaleDark: {
    backgroundColor : '#101010',
  },

  colorsContainer: {
    flexDirection: 'row',
    gap: 5,
  },

  inputContainer: {
    gap: 20,
  },

  saisie: {
    backgroundColor: '#ffffff',
    color: '#101010',
    padding: 18,
    borderRadius: 10,
    width: 310
  },

  saisieDark: {
    backgroundColor: '#282828',
    color: '#f0f0f0',
  },

  colorIcone: {
    borderRadius: 8,
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',

    height: 35,
    width: 35,
  },

  buttonContainer: {
    marginTop: 20,
    flexDirection: 'row',
    gap: 5,
  },

  btnAnnuler: {
    backgroundColor: '#cb4a4a',
    height: 40,
    paddingVertical: 10,
    paddingHorizontal: 50,
    borderRadius: 10,
  },

  btnValider: {
    backgroundColor: '#4a59cb',
    height: 40,
    paddingVertical: 10,
    paddingHorizontal: 50,
    borderRadius: 10,
  },

  /* taches */

  tachesContainer:{
    flexDirection: 'column',
    gap: 10,
  },

  tacheBox: {
    backgroundColor: 'white',
    color: 'black',
    width: '95%',
    padding: 15,
    alignItems: 'center',
    borderRadius: 10,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    shadowOffset: {
      height: 3,
    },
    marginBottom:10,
  },

  tacheBoxDark: {
    backgroundColor: '#282828',
    color: 'white',
  },

  tacheTop: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 240,
    height: 40,
  },


});