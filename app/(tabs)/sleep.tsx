import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, Button, Alert } from 'react-native';

export default function SleepScreen() {
  const [hours, setHours] = useState('');
  const [quality, setQuality] = useState('');

  const calculateSleepScore = () => {
    const sleepHours = parseFloat(hours);

    if (!sleepHours || !quality) {
      Alert.alert("Error", "Please enter all fields");
      return;
    }

    let multiplier = 1;

    if (quality.toLowerCase() === 'good') multiplier = 1.2;
    else if (quality.toLowerCase() === 'average') multiplier = 1;
    else if (quality.toLowerCase() === 'poor') multiplier = 0.7;

    const score = (sleepHours / 8) * 100 * multiplier;

    Alert.alert("Sleep Score", `Your Sleep Score is ${score.toFixed(2)}%`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sleep Tracker</Text>

      <TextInput
        placeholder="Enter hours slept"
        keyboardType="numeric"
        value={hours}
        onChangeText={setHours}
        style={styles.input}
      />

      <TextInput
        placeholder="Enter quality (Good/Average/Poor)"
        value={quality}
        onChangeText={setQuality}
        style={styles.input}
      />

      <Button title="Calculate Sleep Score" onPress={calculateSleepScore} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 15,
    borderRadius: 5,
  },
});
