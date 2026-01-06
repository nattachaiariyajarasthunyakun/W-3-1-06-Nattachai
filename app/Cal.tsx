import { useRouter } from 'expo-router'
import React, { useState } from 'react'
import { Button, Text, TextInput, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function Cal() {

  const router = useRouter()
  const [side, setSide] = useState(0)
  const [area, setArea] = useState(0)

  function CalArea() {
    var result = side * side
    setArea(result)
  }

  return (
    <SafeAreaView style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: "#CFECEC" }}>
      <View style={{ gap: 10, padding: 10, alignItems: "center", backgroundColor:'white', borderRadius:10}}>
        <Text>Caculator square</Text>
        <Text>ขนาดของด้าน : {side} , พื้นที่สี่เหลี่ยมจัตุรัส : {area}</Text>
        <TextInput
          style={{ borderWidth: 1, width: 250 }} placeholder='กรอกขนาดของด้าน'
          onChangeText={(e) => setSide(Number(e))} />
        <Button title='คำนวณ' onPress={() => CalArea()} color={'lime'} />
        <Button title='Back' onPress={() => router.navigate("/")} color={'red'} />
        <Button title='Velocity' onPress={() => router.navigate("/Work1")} color={'lime'} />
      </View>
    </SafeAreaView>
  )
}