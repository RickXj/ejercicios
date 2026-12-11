import { View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>Mi Agenda</Text>
      <Text>Ian Juank</Text>
      <Button title="Clases"
        onPress={() => Alert.alert('clases')} />
      <Button title="Actividades"
        onPress={() => Alert.alert('Actividades')} />
      <Button title="Recordatorios"
        onPress={() => Alert.alert('Recordatorios')} />
    </View>
  );
}
