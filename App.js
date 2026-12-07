import { StatusBar } from 'expo-status-bar';
import { useState, useEffect } from 'react';
import { StyleSheet, Text, View, Image, Modal, TouchableOpacity, TouchableHighlight, TextInput, Pressable, FlatList, useCallback } from 'react-native';
import colors from './data/color.json'; //https://jsonlint.com/datasets/colors



function Tache({id, titre, description, couleurIcon, estFinie, darkMode, appliquerFin}){
  const [finie, setFinie] = useState(estFinie)

  return (
    <View style={[[darkMode ? [styles.tacheBox, styles.tacheBoxDark] : styles.tacheBox], [finie ? styles.taskDone : '']]}>
      <View style={styles.tacheTop}>
        <View style={[styles.iconeCarre, {backgroundColor: couleurIcon}]}></View>
        <Text style={[[darkMode ? {color:'#ffffff'} : {color:'#000000'}], {fontSize: 25}]}>{titre}</Text>
      </View>
      <View style={{backgroundColor: '#8f8f8f', height: 1, width: 360, marginVertical: 10}}></View>
      <View style={{width: '100%', justifyContent: 'flex-start'}}>
        <Text style={[[darkMode ? {color:'#ffffff'} : {color:'#000000'}], {height: 80, left: 0}]}>{description}</Text>
      </View>
      <TouchableOpacity onPress={()=> {
        setFinie(!finie)
        appliquerFin(id)
        }}>
        <Text style={{ color: "#8f8f8f", fontSize: 15}}>[ Marquer comme {finie ? 'inachevée' : 'finie'} ]</Text>
      </TouchableOpacity>
    </View>

  )  
}


export default function App() {

  const placeholdTask = [ // penser a changer le idTask State à 0 !!!!!!!! & placeholder settaches
    {id: 1, titre: 'Lire', description: 'Rendre les livres suivant à tes potes avant noël : mythologies grecques, misvil', couleurIcon: '#00FF00', estFinie: false},
    {id: 2, titre: 'Regarder Film', description: 'Re-regarder le film WALL-E', couleurIcon: '#A200FF', estFinie: false},
    {id: 3, titre: 'Finir projet application aaa', description: 'finally!!!!', couleurIcon: '#FF00FF', estFinie: true},
    {id: 4, titre: 'Faire mes courses', description: '', couleurIcon: '#FF0000', estFinie: false},
    {id: 5, titre: 'Manga', description: 'Acheter nouveaux mangas', couleurIcon: '#00FF00', estFinie: true},
    {id: 6, titre: 'Ranger tiroirs', description: 'salle de bain, cuisine, chambre', couleurIcon: '#0000FF', estFinie: false},
  ]

  const [taches, setTaches] = useState(placeholdTask)
  const [filter, setFilter] = useState('All')
  const [filteredData, setFilteredData] = useState(taches)

  const [idTask, setIdTask] = useState(6)
  const [title, setTitle] = useState('')
  const [desc, setDescription] = useState('')
  const [btnDesactive, setBtnDesactive] = useState(false)

  const [darkMode, setDarkMode] = useState(false)
  const [formOuvert, setFormOuvert] = useState(false)
  const [paramOuvert, setParamOuvert] = useState(false)
  const [pressedColor, setPressedColor] = useState('#0000FF')

  function filtrer(nomFiltre){
    if(nomFiltre == 'All'){
      setFilteredData(taches)
    } else if(nomFiltre == 'Current'){
      setFilteredData(taches.filter((tache) => tache.estFinie === false))
      } else {
      setFilteredData(taches.filter((tache) => tache.couleurIcon === nomFiltre))      
      }
  } 

  function appliquerFin(id){
    setTaches(prev =>
      prev.map(tache => tache.id === id ? { ...tache, estFinie: !tache.estFinie} : tache)
    )
  }

  const renderItem =
  ({ item }) => (
    <Tache
      id={item.id}
      titre={item.titre}
      description={item.description}
      couleurIcon={item.couleurIcon}
      estFinie={item.estFinie}
      darkMode={darkMode}
      appliquerFin={appliquerFin}
    />
  )

  useEffect(() => {
    if (title.length > 28) {
    setBtnDesactive(true)
    } else {
    setBtnDesactive(false)
    }
  }, [title])


  useEffect(() => {
    //alert("Nouvelle tâche ajoutée !")
  }, [idTask])

  function EmptyList(){
    return(
      <Text>Pas encore de tâche ajoutée !</Text>
    )
  }
  

  return (
    <View style={darkMode ? [styles.container, styles.mainDark] : styles.container }>
      <View style={darkMode ? [styles.top, styles.topDark] : styles.top}>
        <TouchableOpacity onPress={() => {
          setDarkMode(!darkMode)
          }} >
          <Image style={styles.iconeCarre}
            source={require('./assets/favicon.png')}
          />
        </TouchableOpacity>
        <Text style={darkMode ? [styles.titreApp, styles.titreAppDark] : styles.titreApp}>RemindHer</Text>
        <TouchableOpacity onPress={() => {
          setParamOuvert(true)
          }} >
          <Image style={styles.iconeCarre}
            source={require('./assets/favicon.png')}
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

        <View style={{bottom: 0}}>
          { idTask == 0 ? EmptyList() : '' }
          <FlatList
            data={filteredData}
            extraData={darkMode}
            renderItem={renderItem}
            keyExtractor={item => item.id}
            style={{ left: 9, maxHeight: 620}}
            showsVerticalScrollIndicator={false}
            showsHorizontalScrollIndicator={false}
          />
        </View>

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
              style={styles.btnAnnuler} onPress={()=>setFormOuvert(false)}>
                <Text>Annuler</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[[darkMode ? [styles.btnValider, styles.btnValiderDark] : styles.btnValider], [btnDesactive ? styles.btnDesac : '']]}
                disabled={btnDesactive}
                onPress={() => {
                if (title.trim() !== "") {
                  const newId = idTask + 1
                  setIdTask(newId)
                  const newTache = {id: newId, titre: title, description: desc, couleurIcon: pressedColor, estFinie: false}
                  setTaches(prev => [...prev, newTache])
                  setFormOuvert(false)
                  setDescription('')
                  setTitle('')
                } else {
                  alert("Le champ du titre vide !");
                }                
                }}>
                  <Text>Ajouter</Text>
                </TouchableOpacity>
            </View>
        </View>
      </Modal>

      <Modal visible = {paramOuvert} animationType={"slide"}>
        <View style = {[[darkMode? [styles.addModale, styles.addModaleDark] : styles.addModale], {paddingTop: 0}]}>
          <View style={{flexDirection: 'row', alignItems: 'center', gap: 20, marginBottom: 20}}>
            <Text style = {[[darkMode ? {color:'#f0f0f0'} : {color:'#101010'}], {fontSize: 22, fontWeight:'bold'}]}>Paramètres</Text>
            <TouchableOpacity 
            style={styles.btnSortir}
            onPress={()=>setParamOuvert(false)}>
              <Text>⛌</Text>
            </TouchableOpacity>
            </View>
          <View style={{width: '70%'}}>
            <Text style = {[[darkMode ? {color:'#f0f0f0'} : {color:'#101010'}], {fontSize: 18, marginBottom: 10}]}>Mode : {darkMode ? 'Sombre' : 'Clair'}</Text>
            <Text style = {[[darkMode ? {color:'#f0f0f0'} : {color:'#101010'}], {fontSize: 18, marginBottom: 10}]}>Nombre de tâches : </Text>
            <View style={styles.colorsList}>
              {colors.colors.map((color) => (
                <View style={{flexDirection: 'row', alignItems: 'center', gap: 8}}>
                  <View key={color.id} style={[styles.colorIcone, {backgroundColor: color.hex, maxWidth: 35}]}></View>
                  <Text style={[[darkMode ? {color:'#f0f0f0'} : {color:'#101010'}], {fontSize: 18}]}>
                    {taches.filter((tache) => tache.couleurIcon === color.hex).length}
                  </Text>
                </View>
              ))}
              <Text style={[[darkMode ? {color:'#f0f0f0'} : {color:'#101010'}], {fontSize: 18}]}>Finies : {taches.filter((tache) => tache.estFinie === true).length}</Text>
              <Text style={[[darkMode ? {color:'#f0f0f0'} : {color:'#101010'}], {fontSize: 18}]}>Total : {taches.length}</Text>
            </View>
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


  /* modales */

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

  colorsList: {
    flexDirection: 'column',
    gap: 7,
    height: 300,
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

  btnSortir: {
    backgroundColor: '#cb4a4a',
    height: 30,
    padding: 8,
    borderRadius: 10,
  },

  btnValider: {
    backgroundColor: '#4a59cb',
    height: 40,
    paddingVertical: 10,
    paddingHorizontal: 50,
    borderRadius: 10,
  },

  btnDesac: {
    opacity: 0.5,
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
    alignItems: 'center',
    justifyContent: 'flex-start',
    gap: 10,
    height: 40,
    width: '100%',
  },

  taskDone: {
    opacity: .4,
  }

});