import { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, FlatList } from 'react-native';
import colors from './../data/color.json'; //https://jsonlint.com/datasets/colors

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


const RenderTache = ({darkMode, idTask, filteredData, setTaches}) => {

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

    function EmptyList(){
        return(
        <Text>Pas encore de tâche ajoutée !</Text>
        )
    }

return (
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
)}

const styles = StyleSheet.create({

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
    },

    iconeCarre: {
        height: 35,
        width: 35,
        borderRadius: 10,
    },

})

export default RenderTache;