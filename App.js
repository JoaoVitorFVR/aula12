import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View, Button } from 'react-native';
import { LightSensor } from 'expo-sensors';
import * as Speech from 'expo-speech';

export default function App() {

  const [sensorValue, setSensorValue] = useState(0);
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {

    const subscription = LightSensor.addListener(data => {
      setSensorValue(data.illuminance);
    });

    return () => {
      subscription.remove();
    };

  }, []);

  const verificarLuminosidade = () => {

    setDisplayValue(sensorValue);

    if (sensorValue < 50) {
      Speech.speak('está escuro aqui');
    }
  };

  return (
    <View style={styles.container}>

      <Text style={styles.text}>
        Luminosidade: {displayValue.toFixed(2)} lux
      </Text>

      <Button
        title="Verificar Luminosidade"
        onPress={verificarLuminosidade}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  text: {
    fontSize: 24,
    marginBottom: 20,
  },
});