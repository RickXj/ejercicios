import { View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>Tecnico Salesiano</Text>
      <Text>Menú principal</Text>
      <Button title="oferta academica"
        onPress={() => Alert.alert('Oferta Academica')} />
      <Button title="Horario"
        onPress={() => Alert.alert('Horarios')} />
      <Button title="Contactos"
        onPress={() => Alert.alert('Contactos')} />
    </View>
  );
}
