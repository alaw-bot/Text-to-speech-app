import * as Speech from 'expo-speech';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { Button, StyleSheet, TextInput, View } from 'react-native';

export default function App() {
  const [name, setName] = React.useState('');

  const listAllVoiceOptions = async () => {
    const voices = await Speech.getAvailableVoicesAsync();
    console.log('Available voices:', voices);
  };

  React.useEffect(() => {
    listAllVoiceOptions();
  }, []);

  const speakGreeting = async () => {
    if (!name.trim()) return;

    const greeting = `Hi ${name}`;
    const voices = await Speech.getAvailableVoicesAsync();
    const englishVoice = voices.find(v => v.language.startsWith('en'));

    const options = {
      voice: englishVoice?.identifier,
      pitch: 1.2,
      rate: 1.0,
    };

    console.log('Speaking:', greeting);
    Speech.speak(greeting, options);
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        onChangeText={setName}
        value={name}
        placeholder="Enter your name"
      />
      <Button title="Speak" onPress={speakGreeting} />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  input: {
    alignSelf: 'stretch',
    height: 40,
    borderBottomWidth: 2,
    borderBottomColor: 'red',
    margin: 8,
    paddingHorizontal: 10,
  },
});
