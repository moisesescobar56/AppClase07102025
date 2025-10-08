// dependencias
import { StyleSheet, Text, View, Button, Alert } from 'react-native';


// logica
export default function App() {

  function saludar() {
    Alert.alert('Info', 'Hola Mundo');
  }

  return (
    <View style={styles.container} >
      <Text>¡Hola Mundo!</Text>
      
      <Button title='Click' 
        color="#9513a1ff"
        onPress={saludar} />
    </View>
  );
}

// estilos
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "f4f4f4",
    alignItems: "center",
    marginTop: 10
  }
});