import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Dimensions, TouchableOpacity, Alert } from 'react-native';
import MapView, { Marker, Polyline } from 'react-native-maps';
import { useRouter, useLocalSearchParams } from 'expo-router';

const { width, height } = Dimensions.get('window');

const MapScreen = () => {
  const router = useRouter();
  const params = useLocalSearchParams();
  const destination = params.destination as string;
  
  // Mock coordinates - in a real app, these would come from location services
  const [userLocation, setUserLocation] = useState({
    latitude: 48.8566, // Paris coordinates as example
    longitude: 2.3522,
  });
  
  const [destinationLocation, setDestinationLocation] = useState({
    latitude: 48.8666, // Slightly different for demo
    longitude: 2.3622,
  });
  
  // Mock route coordinates (in a real app, this would come from a routing API)
  const routeCoordinates = [
    { latitude: userLocation.latitude, longitude: userLocation.longitude },
    { latitude: userLocation.latitude + 0.002, longitude: userLocation.longitude + 0.002 },
    { latitude: userLocation.latitude + 0.004, longitude: userLocation.longitude + 0.004 },
    { latitude: destinationLocation.latitude, longitude: destinationLocation.longitude },
  ];

  const handleConfirmRide = () => {
    router.push(`/ride?destination=${destination}&rideType=UberX`);
  };

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={{
          latitude: userLocation.latitude,
          longitude: userLocation.longitude,
          latitudeDelta: 0.0922,
          longitudeDelta: 0.0421,
        }}
      >
        <Marker
          coordinate={userLocation}
          title="Your Location"
          pinColor="blue"
        />
        <Marker
          coordinate={destinationLocation}
          title="Destination"
          pinColor="red"
        />
        <Polyline
          coordinates={routeCoordinates}
          strokeColor="#000"
          strokeWidth={4}
        />
      </MapView>
      
      <View style={styles.destinationInfo}>
        <Text style={styles.destinationText}>To: {destination}</Text>
        <Text style={styles.timeEstimate}>Estimated time: 12 min</Text>
      </View>
      
      <TouchableOpacity style={styles.confirmButton} onPress={handleConfirmRide}>
        <Text style={styles.confirmButtonText}>Confirm Ride</Text>
      </TouchableOpacity>
      
      <TouchableOpacity 
        style={styles.backButton} 
        onPress={() => router.back()}
      >
        <Text style={styles.backButtonText}>← Back</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  map: {
    width: width,
    height: height,
  },
  destinationInfo: {
    position: 'absolute',
    top: 20,
    left: 20,
    right: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    padding: 15,
    borderRadius: 10,
    elevation: 5,
  },
  destinationText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  timeEstimate: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
  confirmButton: {
    position: 'absolute',
    bottom: 30,
    left: 20,
    right: 20,
    backgroundColor: '#000',
    padding: 18,
    borderRadius: 8,
    alignItems: 'center',
  },
  confirmButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  backButton: {
    position: 'absolute',
    top: 40,
    left: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    padding: 10,
    borderRadius: 20,
  },
  backButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default MapScreen;