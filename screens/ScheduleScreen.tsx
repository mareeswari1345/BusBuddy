import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Animated,
} from "react-native";
import { RouteProp } from "@react-navigation/native";
import { RootStackParamList } from "../navigation/AppNavigator";
import Colours from "../constants/Colours";

type ScheduleScreenRouteProp = RouteProp<RootStackParamList, "Schedule">;

type Props = {
  route: ScheduleScreenRouteProp;
};

const stops = [
  { id: "1", name: "Kovilpatti", arrival: "12:30 PM", departure: "12:32 PM" },
  { id: "2", name: "Sattur", arrival: "1:00 PM", departure: "1:02 PM" },
  { id: "3", name: "Virudhunagar", arrival: "1:30 PM", departure: "1:32 PM" },
  { id: "4", name: "Tirumangalam", arrival: "2:00 PM", departure: "2:02 PM" },
  { id: "5", name: "Madurai", arrival: "2:30 PM", departure: "2:32 PM" },
];

export default function ScheduleScreen({ route }: Props) {
  const { busId } = route.params;

  const [currentStop, setCurrentStop] = useState(0);
  const translateY = useRef(new Animated.Value(0)).current;
  const ITEM_HEIGHT = 100; // each row height

  useEffect(() => {
    let stopIndex = 0;

    const moveBus = () => {
      if (stopIndex < stops.length - 1) {
        stopIndex++;

        Animated.timing(translateY, {
          toValue: stopIndex * ITEM_HEIGHT,
          duration: 20000, 
          useNativeDriver: true,
        }).start(() => {
          setCurrentStop(stopIndex); 
          moveBus();
        });
      }
    };

    moveBus();

    return () => translateY.stopAnimation(); 
  }, []);

  const renderItem = ({ item, index }: { item: typeof stops[0]; index: number }) => {
    const isActive = index === currentStop;
    return (
      <View style={styles.stopContainer}>
        {/* Timeline */}
        <View style={styles.timeline}>
          <View
            style={[
              styles.circle,
              { backgroundColor: isActive ? Colours.primary : Colours.border },
            ]}
          />
          {index !== stops.length - 1 && <View style={styles.line} />}
        </View>

        {/* Stop details */}
        <View style={styles.stopDetails}>
          <Text style={[styles.stopName, isActive && { color: Colours.primary }]}>
            {item.name}
          </Text>
          <Text style={styles.time}>Arrival: {item.arrival}</Text>
          <Text style={styles.time}>Departure: {item.departure}</Text>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Schedule for Bus {busId}</Text>

      <View style={{ flex: 1 }}>
        <FlatList
          data={stops}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingBottom: 50 }}
        />

        {/* Moving bus 🚍 */}
        <Animated.View
          style={[
            styles.busIcon,
            { transform: [{ translateY }] },
          ]}
        >
          <Text style={{ fontSize: 24 }}>🚍</Text>
        </Animated.View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colours.secondary, 
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: Colours.primary, 
    marginBottom: 20,
    textAlign: "center",
  },
  stopContainer: {
    flexDirection: "row",
    alignItems: "flex-start",
    height: 100,
  },
  timeline: {
    width: 40,
    alignItems: "center",
  },
  circle: {
    width: 16,
    height: 16,
    borderRadius: 8,
    marginVertical: 5,
  },
  line: {
    width: 2,
    flex: 1,
    backgroundColor: Colours.border,
  },
  stopDetails: {
    flex: 1,
    paddingLeft: 10,
    justifyContent: "center",
    borderBottomWidth: 1,
    borderBottomColor: Colours.border,
  },
  stopName: {
    fontSize: 18,
    fontWeight: "600",
    color: Colours.textDark,
  },
  time: {
    fontSize: 14,
    color: Colours.textLight,
  },
  busIcon: {
    position: "absolute",
    left: 12, 
    top: 0,
  },
});
