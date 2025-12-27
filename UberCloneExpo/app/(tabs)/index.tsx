import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';

const HomeScreen = () => {
  const [pickup, setPickup] = useState('');
  const [destination, setDestination] = useState('');
  const router = useRouter();

  const handleSearch = () => {
    if (destination) {
      router.push(`/map?destination=${destination}`);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.menuButton}>
            <Text style={styles.menuText}>☰</Text>
          </TouchableOpacity>
          <Text style={styles.title}>Uber</Text>
          <TouchableOpacity style={styles.profileButton}>
            <Text style={styles.profileText}>👤</Text>
          </TouchableOpacity>
        </View>

        {/* Search Section */}
        <View style={styles.searchContainer}>
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Pickup</Text>
            <TextInput
              style={styles.input}
              placeholder="Current location"
              value={pickup}
              onChangeText={setPickup}
              editable={false}
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Destination</Text>
            <TextInput
              style={styles.input}
              placeholder="Where to?"
              value={destination}
              onChangeText={setDestination}
              placeholderTextColor="#888"
            />
          </View>

          <TouchableOpacity style={styles.searchButton} onPress={handleSearch}>
            <Text style={styles.searchButtonText}>Search</Text>
          </TouchableOpacity>
        </View>

        {/* Ride Options */}
        <View style={styles.optionsContainer}>
          <Text style={styles.sectionTitle}>Choose a ride</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <RideOption 
              icon="🚗" 
              title="UberX" 
              time="5 min away" 
              price="€12.50" 
              onPress={() => router.push(`/ride?destination=${destination}&rideType=UberX`)} 
            />
            <RideOption 
              icon="🚙" 
              title="UberXL" 
              time="7 min away" 
              price="€16.75" 
              onPress={() => router.push(`/ride?destination=${destination}&rideType=UberXL`)} 
            />
            <RideOption 
              icon="🚕" 
              title="Uber Black" 
              time="10 min away" 
              price="€22.30" 
              onPress={() => router.push(`/ride?destination=${destination}&rideType=Uber Black`)} 
            />
          </ScrollView>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const RideOption = ({ icon, title, time, price, onPress }) => {
  return (
    <TouchableOpacity style={styles.rideOption} onPress={onPress}>
      <Text style={styles.rideIcon}>{icon}</Text>
      <Text style={styles.rideTitle}>{title}</Text>
      <Text style={styles.rideTime}>{time}</Text>
      <Text style={styles.ridePrice}>{price}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    paddingBottom: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  menuButton: {
    padding: 5,
  },
  menuText: {
    fontSize: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
  },
  profileButton: {
    padding: 5,
  },
  profileText: {
    fontSize: 20,
  },
  searchContainer: {
    margin: 20,
    marginTop: 10,
  },
  inputContainer: {
    marginBottom: 15,
  },
  label: {
    fontSize: 12,
    color: '#888',
    marginBottom: 5,
    fontWeight: 'bold',
  },
  input: {
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    padding: 15,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
  },
  searchButton: {
    backgroundColor: '#000',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  searchButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  optionsContainer: {
    margin: 20,
    marginTop: 0,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  rideOption: {
    width: 120,
    marginRight: 15,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    padding: 15,
    alignItems: 'center',
  },
  rideIcon: {
    fontSize: 30,
    marginBottom: 10,
  },
  rideTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  rideTime: {
    fontSize: 12,
    color: '#888',
    marginBottom: 5,
  },
  ridePrice: {
    fontSize: 14,
    fontWeight: 'bold',
  },
});

export default HomeScreen;
