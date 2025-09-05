import { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";

export default function WeatherApp() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState<any>(null);

  const fetchWeather = async () => {
    if (!city) return;
    try {
      const res = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=6.5&longitude=3.4&current_weather=true`
      );
      const data = await res.json();
      setWeather(data.current_weather);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🌤 Weather App</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter city (dummy, Lagos used)"
        value={city}
        onChangeText={setCity}
      />
      <Button title="Get Weather" onPress={fetchWeather} />
      {weather && (
        <View style={styles.result}>
          <Text>Temperature: {weather.temperature}°C</Text>
          <Text>Wind: {weather.windspeed} km/h</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: "center" },
  title: { fontSize: 24, textAlign: "center", marginBottom: 15 },
  input: { borderWidth: 1, padding: 10, marginBottom: 10 },
  result: { marginTop: 20, alignItems: "center" },
});
