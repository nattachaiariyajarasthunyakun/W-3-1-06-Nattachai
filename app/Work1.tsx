import { View, Text, Button, TextInput } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useState } from 'react'

export default function Cal() {

  const router = useRouter()
  const [distance, setDistance] = useState(0)
  const [time, setTime] = useState(0)
  const [speed, setSpeed] = useState(0)

  function CalArea() {
    var result = distance / time
    setSpeed(result)
  }

  return (
    <SafeAreaView style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: "#CFECEC" }}>
      <View style={{ gap: 10, padding: 20, alignItems: "center" , backgroundColor:'white', borderRadius:10}}>
        <Text style={{ fontSize: 40 }}>VelocitY</Text>
        <Text style={{ fontSize: 20 }}>ระยะทาง : {distance} METER, เวลา : {time} H</Text>
        <Text style={{ fontSize: 20 }}>ความเร็ว : {speed} KM/H</Text>
        <TextInput
          style={{ borderWidth: 1, width: 300 }} placeholder='กรอกขนาดของด้าน'
          onChangeText={(e) => setDistance(Number(e))} />
        <TextInput
          style={{ borderWidth: 1, width: 300 }} placeholder='กรอกขนาดของด้าน'
          onChangeText={(h) => setTime(Number(h))} />
        <Button title='คำนวณ' onPress={() => CalArea()} color={'lime'} />
        <Button title='Back' onPress={() => router.navigate("/")} color={'red'} />
        <Button title='Cal' onPress={() => router.navigate("/Cal")} color={'lime'} />
      </View>
    </SafeAreaView>
  )
}