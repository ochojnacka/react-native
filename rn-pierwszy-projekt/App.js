import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

// Główny komponent aplikacji
export default function App() {
  return (
    // View jak <div> - kontener na inne elementy
    <View style={styles.container}>
      <Text>Witajcie na kursie React Native!</Text>
      <Text>To moja pierwsza aplikacja</Text>
      {/* <StatusBar style="auto" /> */}
    </View>
  );
}

// Obiekt stylów przypominający CSS
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center', // wyśrodkowanie w poziomie
    justifyContent: 'center', // wyśrodkowanie w pionie
  },
});
