import { View, Text, ScrollView } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import FlatCard from './components/FlatCard'
// import FileReader from './components/FileReader'
import ScopedStorageComponent from './components/ScopedStorageComponent'

export default function App() {
  return (
    <SafeAreaView>
      <ScrollView>

        <View>
          {/* <FileReader /> */}
          <FlatCard />
          <ScopedStorageComponent/>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}