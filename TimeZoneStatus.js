import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ImageBackground, ScrollView } from 'react-native';

const safeString = (value) => (value !== undefined && value !== null ? String(value) : 'N/A');

const getTime = (timeZone) =>
  new Date().toLocaleString('en-US', {
    timeZone,
    timeStyle: 'medium',
    hourCycle: 'h12',
  });

const getWeather = async (city) => {
  try {
    const apiKey = 'd80f280c9e256dcf041daa8984d9714a'; 
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;
    const response = await fetch(url);
    const data = await response.json();
    return data.main ? data.main.temp : 'N/A';
  } catch (error) {
    return 'N/A';
  }
};

// 1. Define TimeBox separately
const TimeBox = ({ city, time, weather }) => (
  <View style={styles.timebox}>
    <Text style={styles.header}>{safeString(city)}</Text>
    <Text style={styles.time}>{safeString(time)}</Text>
    <Text style={styles.weather}>{`Temp: ${safeString(weather)}°C`}</Text>
  </View>
);

const TimeZoneStatus = () => {
  const [times, setTimes] = useState({});
  const [weatherData, setWeatherData] = useState({});

  useEffect(() => {
    const fetchWeatherData = async () => {
      const cities = ['Kolkata', 'Paris', 'New York', 'London', 'Tokyo', 'Sydney'];
      const weatherUpdates = await Promise.all(
        cities.map(async (city) => {
          const temp = await getWeather(city);
          return { city, temp };
        })
      );
      setWeatherData(weatherUpdates.reduce((acc, { city, temp }) => ({ ...acc, [city]: temp }), {}));
    };
    fetchWeatherData();
  }, []);

  useEffect(() => {
    const updateTimes = () => {
      setTimes({
        India: getTime('Asia/Kolkata'),
        Paris: getTime('Europe/Paris'),
        NewYork: getTime('America/New_York'),
        London: getTime('Europe/London'),
        Tokyo: getTime('Asia/Tokyo'),
        Sydney: getTime('Australia/Sydney'),
      });
    };
    updateTimes();
    const interval = setInterval(updateTimes, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <ImageBackground
      source={{ uri: 'https://images.unsplash.com/photo-1653903056453-a52d9a2df52b?q=80' }}
      style={styles.backgroundImage}
      resizeMode="cover"
    >
      <View style={styles.overlay} />
      <Text style={styles.heading}>Planet Pulse:Time & Weather</Text>
      
      {/* 2. Place the components inside the container */}
      <View style={styles.container}>
        <TimeBox city="India" time={times['India']} weather={weatherData['Kolkata']} />
        <TimeBox city="Paris" time={times['Paris']} weather={weatherData['Paris']} />
        <TimeBox city="New York" time={times['NewYork']} weather={weatherData['New York']} />
        <TimeBox city="London" time={times['London']} weather={weatherData['London']} />
        <TimeBox city="Tokyo" time={times['Tokyo']} weather={weatherData['Tokyo']} />
        <TimeBox city="Sydney" time={times['Sydney']} weather={weatherData['Sydney']} />
      </View>
    </ImageBackground>
  );
};

// ... (Styles remain the same as your original code)
const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center', // Centers all content horizontally
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.7)', // Dark background for contrast
  },
  heading: {
    fontSize: 38,
    fontWeight: 'bold',
    color: '#F5C542',
    fontFamily: 'Brush Script MT',
    textAlign: 'center',
    textShadowColor: '#000',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 5,
    marginBottom: 20, // Space between heading and clocks
  },
  container: {
    flex: 1,
    flexDirection: 'row', // Column layout for time boxes
    flexWrap: 'wrap', // Wrap timeboxes to the next row
    justifyContent: 'center', // Center align horizontally
    alignItems: 'center', // Center align vertically
  },
  timebox: {
    width: 160,
    height: 160,
    borderRadius: 80, // Perfect circle
    backgroundColor: 'rgba(37, 118, 142, 0.6)', // Semi-transparent circle background
    borderWidth: 4,
    borderColor: '#f5c542', // Golden border
    margin: 40, // Spacing between circles
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 10, // Shadow for Android
  },
  header: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  time: {
    fontSize: 16,
    color: '#eee',
  },
  weather: {
    fontSize: 14,
    color: '#ddd',
    marginTop: 5,
  },
});


export default TimeZoneStatus;
