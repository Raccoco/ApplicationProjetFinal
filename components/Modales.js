import { useState, useEffect } from 'react';
import { StyleSheet, Text, View, Modal, TouchableOpacity, Pressable, TextInput } from 'react-native';
import colors from './../data/color.json'; //https://jsonlint.com/datasets/colors
import Temperature from "./Temperature";


const Modales = ({darkMode, taches, setTaches, formOuvert, setFormOuvert, paramOuvert, setParamOuvert, idTask, setIdTask}) => { 

  const [title, setTitle] = useState('')
  const [desc, setDescription] = useState('')
  const [btnDesactive, setBtnDesactive] = useState(false)
  const [pressedColor, setPressedColor] = useState('#0000FF')


  useEffect(() => {
        if (title.length > 28) {
         setBtnDesactive(true)
        } else {
         setBtnDesactive(false)
        }
  }, [title])

  useEffect(() => {
    alert("Nouvelle tâche ajoutée !")
  }, [idTask])

return (
    <View>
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
                style={styles.btnAnnuler} onPress={()=>{
                    setFormOuvert(false)
                    setDescription('')
                    setTitle('')}}>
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
              <Temperature darkMode={darkMode}/>
              <Text style = {[[darkMode ? {color:'#f0f0f0'} : {color:'#101010'}], {fontSize: 18, marginTop: 10, marginBottom: 10}]}>Mode : {darkMode ? 'Sombre' : 'Clair'}</Text>
              <Text style = {[[darkMode ? {color:'#f0f0f0'} : {color:'#101010'}], {fontSize: 18, marginBottom: 10}]}>Nombre de tâches : </Text>
              <View style={styles.colorsList}>
                {colors.colors.map((color) => (
                  <View key={color.id} style={{flexDirection: 'row', alignItems: 'center', gap: 8}}>
                    <View  style={[styles.colorIcone, {backgroundColor: color.hex, maxWidth: 35}]}></View>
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
    </View>
)}

const styles = StyleSheet.create({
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

})

export default Modales;