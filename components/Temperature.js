import {useEffect, useState} from 'react';
import {ActivityIndicator, StyleSheet, Text, View} from 'react-native';


const Temperature = ({darkMode}) => {

    const API_URL = new URL("https://api.open-meteo.com/v1/forecast");

    const [temperatureMin, setTemperatureMin] = useState(null);
    const [temperatureMax, setTemperatureMax] = useState(null);

    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const controller = new AbortController();

        const fetchTemperature = async () => {
            try {
                API_URL.search = new URLSearchParams({
                    latitude: 49.26,
                    longitude: 4.03,
                    daily: "apparent_temperature_min,apparent_temperature_max",
                    timezone: "auto",
                    forecast_days: 1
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
                throw new Error(`Erreur API : ${err.message}`)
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
            </View>
        )
    }

    if(error){
        return(
            <View style={styles.container}>
                <Text style={darkMode ? {color:'white'} : {color:'black'}}>{error}</Text>
            </View>
        )
    }

    return (
        <View style={styles.container}>
            <Text style={[darkMode ? {color:'white'} : {color:'black'}, {fontSize: 18}]}>Températures du jour :</Text>
            <Text style={[darkMode ? {color:'white'} : {color:'black'}, {fontSize: 18}]}>{temperatureMin}°C à {temperatureMax}°C</Text>
      </View>
  );

}

const styles = StyleSheet.create({
  container:  {
    gap: 3,
 },
});

export default Temperature;
