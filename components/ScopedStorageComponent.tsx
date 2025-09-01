import React from 'react'
import * as ScopedStorage from "react-native-scoped-storage"
import { View, Text, Button, Alert } from "react-native";
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function ScopedStorageComponent() {
  return (
    <View>
      <Text>ScopedStorage</Text>
      <View>
        <Button
          title="Open Scoped Storage"
          onPress={async () => {
            try {
              // Now try to open the directory picker
              const vault = await ScopedStorage.openDocumentTree(true);
              Alert.alert("Vault Opened", `Vault URI: ${vault.uri}`);
              console.log("Vault logged:", vault);

              //Storing the URI for later so user doesn't have to pick it everytime.
              await AsyncStorage.setItem('vaultUri', vault.uri);

            } catch (error) {
              const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
              Alert.alert("Error", `Failed to open vault: ${errorMessage}`);
            }
          }}
        />

        <Button
          title='Create a File'
          onPress={async () => {
            // Retrieve the stored vault URI
            const vaultUri = await AsyncStorage.getItem('vaultUri');
            if (!vaultUri) {
              Alert.alert("Error", "No vault URI found. Please open the vault first.");
              return;
            }

            // Use the stored vault URI to create a file
            await ScopedStorage.writeFile(
              vaultUri, // Use the stored vault URI
              '# New Test File\nThis is a test file created in the vault.',
              'NewTestFile.md',
              'text/markdown',
              'utf8',
              false
            )
            Alert.alert("File Created", "NewTestFile.md has been created in the selected vault.");
            console.log("File created successfully in the vault.");

          }}
        />
      </View>
    </View>
  )
}