import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity, TouchableHighlight, Pressable, FlatList } from 'react-native';
import Modales from "./components/Modales";
import RenderTache from "./components/Tache";
import colors from './data/color.json';



export default function App() {

  const placeholdTask = [ // penser a changer le idTask State à 0 !!!!!!!! & placeholder settaches
    {id: 1, titre: 'Lire', description: 'Rendre les livres suivant à tes potes avant noël : mythologies grecques, misvil', couleurIcon: '#00FF00', estFinie: false},
    {id: 2, titre: 'Regarder Film', description: 'Re-regarder le film WALL-E', couleurIcon: '#A200FF', estFinie: false},
    {id: 3, titre: 'Finir projet application aaa', description: 'finally!!!!', couleurIcon: '#FF00FF', estFinie: true},
    {id: 4, titre: 'Faire mes courses', description: '', couleurIcon: '#FF0000', estFinie: false},
    {id: 5, titre: 'Manga', description: 'Acheter nouveaux mangas', couleurIcon: '#00FF00', estFinie: true},
    {id: 6, titre: 'Ranger tiroirs', description: 'salle de bain, cuisine, chambre', couleurIcon: '#0000FF', estFinie: false},
  ]

  const [taches, setTaches] = useState(placeholdTask) // * placehodler > []
  const [filter, setFilter] = useState('All')
  const [filteredData, setFilteredData] = useState(taches)

  const [idTask, setIdTask] = useState(6) // * placehodler > 0
  const [formOuvert, setFormOuvert] = useState(false)
  const [paramOuvert, setParamOuvert] = useState(false)

  const [darkMode, setDarkMode] = useState(false)

  function filtrer(nomFiltre){
    if(nomFiltre == 'All'){
      setFilteredData(taches)
    } else if(nomFiltre == 'Current'){
      setFilteredData(taches.filter((tache) => tache.estFinie === false))
      } else {
      setFilteredData(taches.filter((tache) => tache.couleurIcon === nomFiltre))      
      }
  }

  return (
    <View style={darkMode ? [styles.container, styles.mainDark] : styles.container }>
      <View style={darkMode ? [styles.top, styles.topDark] : styles.top}>
        <TouchableOpacity onPress={() => {
          setDarkMode(!darkMode)
          }} >
          <Image style={styles.iconeCarre}
            source={darkMode ? require('./assets/sun.png') : require('./assets/moon.png')}
          />
        </TouchableOpacity>
        <Text style={darkMode ? [styles.titreApp, styles.titreAppDark] : styles.titreApp}>RemindHer</Text>
        <TouchableOpacity onPress={() => {
          setParamOuvert(true)
          }} >
          <Image style={styles.iconeCarre}
            source={darkMode ? require('./assets/wheel_black.png') : require('./assets/wheel_white.png')}
          />
        </TouchableOpacity>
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
              <Pressable onPress={() => {
                setFilter(filtre.hex)
                filtrer(filtre.hex)}}>
                <Text style={[[darkMode ? {color:'#000000'} : {color:'#ffffff'}], {fontSize: 39, fontWeight: 'bold', left: 4}]}>{filter == filtre.hex ? '⛌' : ' '}</Text>
              </Pressable>
            </View>
            ))}
          <View style={[styles.iconeCarre, {backgroundColor: 'grey'}]}>
              <Pressable onPress={() => {
                setFilter('All')
                filtrer('All')}}>
                <Text style={[[darkMode ? {color:'#000000'} : {color:'#ffffff'}], {fontSize: 39, fontWeight: 'bold', left: 4}]}>{filter == 'All' ? '⛌' : ' '}</Text>
              </Pressable>
          </View>  
          <View style={[styles.iconeCarre, [darkMode ? {backgroundColor:'#ffffff'} : {backgroundColor:'#000000'}]]}>
              <Pressable onPress={() => {
                  setFilter('Current')
                  filtrer('Current')}}>
                <Text style={[[darkMode ? {color:'#000000'} : {color:'#ffffff'}], {fontSize: 39, fontWeight: 'bold', left: 4}]}>{filter == 'Current' ? '⛌' : ' '}</Text>
              </Pressable>
          </View>
        </View>

        <RenderTache darkMode={darkMode} idTask={idTask} filteredData={filteredData} setTaches={setTaches} />
      </View>

      <Modales darkMode={darkMode} taches={taches} setTaches={setTaches} formOuvert={formOuvert} setFormOuvert={setFormOuvert} paramOuvert={paramOuvert} setParamOuvert={setParamOuvert} idTask={idTask} setIdTask={setIdTask} />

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

  iconeCarre: {
    height: 35,
    width: 35,
    borderRadius: 10,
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

  colorsContainer: {
    flexDirection: 'row',
    gap: 5,
  },

});