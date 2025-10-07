import { View, Text, StyleSheet, ImageBackground } from 'react-native'
import React from 'react'

const banner = () => {
  return (
    <View>
      <ImageBackground style={styles.banner} source={{uri:'https://i.pinimg.com/1200x/70/ed/37/70ed374b865450a61578a513184202f4.jpg'}}></ImageBackground>
    </View>
  )
}

export default banner

const styles = StyleSheet.create({
    banner:{
    height: 180,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center'
    }
})