import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button } from 'react-native';
import CustomButton from './src/components/CustomButton';
import CustomInput from './src/components/CustomInput';
import react, { useState } from 'react';

export default function App() {
  //definicion de la variable en estado
  const [email,setEmail] = useState("");
  const [password, setPassword] = useState("");
  // asignacion de un nuevo valor a la variable 
  //setEmail("heydi.reyes@unitec.edu")
  return (
    <View style={styles.container}>
      <Text>Open up App.tsx to start working on your app!</Text>
      <CustomInput 
        onChangeText={setEmail} 
        value={email} 
        placeholder={'Ingresa tu correo'} 
        type='email'     
      />
      <CustomInput 
        onChangeText={setPassword} 
        value={password} 
        placeholder={'Ingresa tu contraseña'} 
        type='password'     
      />
      <CustomButton title ="Mi Boton 1" 
                    onPress={()=>{console.log("1")}}/>
      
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
});
