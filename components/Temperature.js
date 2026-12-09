import {useEffect, useState} from 'react';
import {ActivityIndicator, StyleSheet, Text, View} from 'react-native';


const Temperature = ({}) => {

    const API_URL = new URL("https://api.open-meteo.com/v1/forecast");

    const [temperatureMin, setTemperatureMin] = useState(null);
    const [temperatureMax, setTemperatureMax] = useState(null);

    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);


    const getTodayDate=()=>{
 
      var jour = new Date().getDate();
      var mois = new Date().getMonth() + 1;
      var annee = new Date().getFullYear();
 
      return annee + "-" + mois + "-" + jour
    }

    useEffect(() => {
        const controller = new AbortController();

        const fetchTemperature = async () => {
            try {
                API_URL.search = new URLSearchParams({
                    latitude: 49.26,
                    longitude: 4.03,
                    daily: "apparent_temperature_min, apparent_temperature_max",
                    timezone: "auto",
                    forecast_days: 1,
                }).toString()

                const response = await fetch(API_URL.toString(), {signal: controller.signal});

                if(!response.ok){
                    const body = await response.text()
                    throw new Error(`Erreur API :  ${response.status} : ${body}`);
                }

                const data = await response.json();
                setTemperatureMin(data.daily.apparent_temperature_min[0]);
                setTemperatureMax(data.daily.apparent_temperature_max[0]);

            }
            catch(err){
                setError(err.message);
                //throw new Error(`Erreur API : ${err.message}`);
            }
            finally {
                setIsLoading(false);
            }
        }

        fetchTemperature();

        return () => controller.abort();

    }, []);

    if(isLoading){
        return(
            <View style={styles.container}>
                <ActivityIndicator size="large" color="grey" />
                <Text>Chargement..</Text>
            </View>
        )
    }

    if(error){
        return(
            <View style={styles.container}>
                <Text> Erreur : {error}</Text>
            </View>
        )
    }

    return (
        <View style={styles.container}>
            <Text>Plage des temperatures du jour : {temperatureMin}° - {temperatureMax}°</Text>
      </View>
  );




/*

const responses = await fetchWeatherApi(url, params);

// Process first location. Add a for-loop for multiple locations or weather models
const response = responses[0];

// Attributes for timezone and location
const latitude = response.latitude();
const longitude = response.longitude();
const elevation = response.elevation();
const timezone = response.timezone();
const timezoneAbbreviation = response.timezoneAbbreviation();
const utcOffsetSeconds = response.utcOffsetSeconds();

console.log(
	`\nCoordinates: ${Math.abs(latitude)}°${latitude < 0 ? 'S' : 'N'} ${Math.abs(longitude)}°${longitude < 0 ? 'W' : 'E'}`,
	`\nElevation: ${elevation}m asl`,
	`\nTimezone: ${timezone} ${timezoneAbbreviation}`,
	`\nTimezone difference to GMT+0: ${utcOffsetSeconds}s`,
);

const daily = response.daily()!;

// Note: The order of weather variables in the URL query and the indices below need to match!
const weatherData = {
	daily: {
		time: Array.from(
			{ length: (Number(daily.timeEnd()) - Number(daily.time())) / daily.interval() }, 
			(_ , i) => new Date((Number(daily.time()) + i * daily.interval() + utcOffsetSeconds) * 1000)
		),
		apparent_temperature_min: daily.variables(0)!.valuesArray(),
		apparent_temperature_max: daily.variables(1)!.valuesArray(),
	},
};

// The 'weatherData' object now contains a simple structure, with arrays of datetimes and weather information
console.log("\nDaily data:\n", weatherData.daily)


*/


/*

    useEffect(() => {
        const controller = new AbortController();

        const fetchTemperature = async () => {
            try {
                const response = await fetch(API_URL, {signal: controller.signal});

                if(!response.ok){
                    throw new Error('Erreur API :  ${response.status}');
                }

                const data = await response.json();
                setTemperatureMin(data.products);
                setTemperatureMax(data.products);

            }
            catch(err){
                throw new Error('Erreur API : ${err.message}');
            }
            finally {
                setIsLoading(false);
            }
        }

        fetchProducts();

        //nettoyage : éxécuté au démontage du composant - facultatif
        return () => controller.abort();
    },
        //tableau vide pour lancer une seule fois l'appel de l'API au démarrage
        []);

    //si notre etat de chargement est true, on affiche un loadscreen
    if(isLoading){
        return(
            <View style={styles.container}>
                <ActivityIndicator size="large" color="blue" />
            </View>
        )
    }

    //si notre API renvoi une erreur on affiche un message d'erreur
    if(error){
        return(
            <View style={styles.container}>
                <Text> Erreur : {error}</Text>
            </View>
        )
    }

  return (
      <View style={styles.container}>
          <FlatList
              data={products}
              keyExtractor={(item)=> item.id}
              renderItem={({item}) => (
                  <View style={styles.card}>
                      <Image style= {styles.image} source={{ uri : item.thumbnail}}/>
                      <View style={{flex :1 }}>
                          <Text>{item.title}</Text>
                          <Text>{item.category}</Text>
                          <Text>{item.price} €</Text>
                      </View>
                  </View>
                  )}
          />
      </View>
  );*/
}

const styles = StyleSheet.create({
  container:  {
    flex: 1,
    justifyContent: 'center', 
    margin: 10},
});

export default Temperature;
