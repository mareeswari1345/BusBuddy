import React from "react";
import { View, Text, Pressable, StyleSheet, FlatList } from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useNavigation } from "@react-navigation/native";
import { RootStackParamList } from "../navigation/AppNavigator";
import Colours from "../constants/Colours";

type BusListScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "BusList"
>;

export default function BusListScreen() {
  const navigation = useNavigation<BusListScreenNavigationProp>();

  const buses = [
    {
      number: "2001",
      route: "Aruppukottai → Virudhunagar",
      departure: "6:30 AM",
      arrival: "7:15 AM",
      duration: "45m",
    },
    {
      number: "2004",
      route: "Madurai → Aruppukottai",
      departure: "8:00 AM",
      arrival: "9:10 AM",
      duration: "1h 10m",
    },
    {
      number: "2010",
      route: "Virudhunagar → Chennai",
      departure: "9:30 AM",
      arrival: "2:00 PM",
      duration: "4h 30m",
    },
    {
      number: "2015",
      route: "Madurai → Coimbatore",
      departure: "11:00 AM",
      arrival: "3:15 PM",
      duration: "4h 15m",
    },
    {
      number: "2020",
      route: "Aruppukottai → Madurai",
      departure: "1:00 PM",
      arrival: "2:20 PM",
      duration: "1h 20m",
    },
    {
      number: "2025",
      route: "Chennai → Madurai",
      departure: "3:45 PM",
      arrival: "9:00 PM",
      duration: "5h 15m",
    },
    {
      number: "2030",
      route: "Madurai → Tirunelveli",
      departure: "5:00 PM",
      arrival: "7:00 PM",
      duration: "2h",
    },
    {
      number: "2035",
      route: "Virudhunagar → Bangalore",
      departure: "10:00 PM",
      arrival: "6:00 AM",
      duration: "8h",
    },
  ];

  const renderBusCard = ({ item }: { item: typeof buses[0] }) => (
    <Pressable
      style={({ pressed }) => [
        styles.card,
        pressed && styles.cardPressed, 
      ]}
      onPress={() => navigation.navigate("Schedule", { busId: item.number })}
    >
      <View style={styles.row}>
        <Text style={styles.busNumber}>{item.number}</Text>
        <Text style={styles.duration}>{item.duration}</Text>
      </View>
      <Text style={styles.route}>{item.route}</Text>
      <View style={styles.row}>
        <Text style={styles.time}>{item.departure}</Text>
        <Text style={styles.arrow}>→</Text>
        <Text style={styles.time}>{item.arrival}</Text>
      </View>
    </Pressable>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Available Buses</Text>
      <FlatList
        data={buses}
        keyExtractor={(item) => item.number}
        renderItem={renderBusCard}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colours.secondary,
    padding: 16,
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
    color: Colours.primary,
  },
  card: {
    backgroundColor: Colours.secondary,
    borderWidth: 1,
    borderColor: Colours.primary,
    borderRadius: 10,
    padding: 16,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  cardPressed: {
    backgroundColor: "#ffe5e5", 
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  busNumber: {
    fontSize: 18,
    fontWeight: "bold",
    color: Colours.primary,
  },
  route: {
    fontSize: 16,
    color: Colours.textDark,
    marginBottom: 6,
  },
  duration: {
    fontSize: 14,
    fontWeight: "500",
    color: Colours.textLight,
  },
  time: {
    fontSize: 15,
    fontWeight: "600",
    color: Colours.textDark,
  },
  arrow: {
    fontSize: 16,
    fontWeight: "bold",
    color: Colours.primary,
    marginHorizontal: 5,
  },
});
