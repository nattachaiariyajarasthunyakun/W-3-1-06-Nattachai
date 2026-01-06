import { View, Text, Button } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function App() {

  const router = useRouter()

  return (
    <SafeAreaView style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: "#CFECEC" }}>
      <View style={{ gap: 10, padding: 10, alignItems: 'center' }}>
        <Text style={{ fontSize: 50 }}>KEYES APPS</Text>
        <Button title='Calculator' onPress={() => router.navigate("/Cal")} />
        <Button title='Velocity' onPress={() => router.navigate("/Work1")} color={'#0C090A'} />
      </View>
    </SafeAreaView>
  )
}