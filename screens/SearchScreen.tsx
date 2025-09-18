import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useNavigation } from "@react-navigation/native";
import { RootStackParamList } from "../navigation/AppNavigator";
import Colours from "../constants/Colours";

type SearchScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "Search"
>;

export default function SearchScreen() {
  const navigation = useNavigation<SearchScreenNavigationProp>();
  const [source, setSource] = useState("");
  const [destination, setDestination] = useState("");

  const handleFindBus = () => {
    if (source.trim() && destination.trim()) {
      navigation.navigate("BusList", { source, destination });
    } else {
      Alert.alert("Missing Fields", "Please enter both source and destination.");
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <Text style={styles.title}>Find Your Bus</Text>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Source</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter Source"
          value={source}
          onChangeText={setSource}
          placeholderTextColor={Colours.textLight}
        />
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Destination</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter Destination"
          value={destination}
          onChangeText={setDestination}
          placeholderTextColor={Colours.textLight}
        />
      </View>

      {/* 🚍 Custom Bus Button */}
      <TouchableOpacity style={styles.busButton} onPress={handleFindBus}>
        <View style={styles.busBody}>
          <Text style={styles.busText}>FIND BUS</Text>
        </View>
        <View style={styles.wheelsContainer}>
          <View style={styles.wheel} />
          <View style={styles.wheel} />
        </View>
      </TouchableOpacity>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colours.secondary,
    padding: 20,
    justifyContent: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: Colours.primary,
    textAlign: "center",
    marginBottom: 40,
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    color: Colours.textDark,
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: Colours.primary,
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 14,
    fontSize: 16,
    color: Colours.textDark,
    backgroundColor: Colours.secondary,
  },
  busButton: {
    alignItems: "center",
    marginTop: 40,
  },
  busBody: {
    backgroundColor: Colours.primary,
    width: 180,
    height: 70,
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
  },
  busText: {
    color: Colours.secondary,
    fontSize: 18,
    fontWeight: "bold",
  },
  wheelsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: 140,
    marginTop: -15,
  },
  wheel: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: Colours.textDark,
  },
});