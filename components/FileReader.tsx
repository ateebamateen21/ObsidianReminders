import React from "react";
import { View, Text, Button, Alert } from "react-native";
import { pick, keepLocalCopy, pickDirectory } from "@react-native-documents/picker";
import { requestStoragePermission } from './../utilities/AndroidPermissions'; // Ensure you import the permission request function if needed

const FileReader = () => {
  const pickImportModeFile = async () => {
    try {
      const [file] = await pick()

      // file has { name, uri, mimeType, size } etc.
      Alert.alert(
        "File Info",
        `Name: ${file.name}
        Type: ${file.type ?? 'unknown'}
        Size: ${file.size ?? 'unknown'} bytes
        URI: ${file.uri}`
      );

      const [copyResult] = await keepLocalCopy({
        files: [
          {
            uri: file.uri,
            fileName: file.name ?? 'fallback-name',
          },
        ],
        destination: 'cachesDirectory',
      })
      if (copyResult.status === 'success') {
        // do something with the local copy:
        console.log(copyResult.localUri)
      }
    } catch (err) {
      // see error handling
    }
  };

  const pickOpenModeFile = async () => {
    try {
      const [file] = await pick({
        mode: "open",
      });

      // file has { name, uri, mimeType, size } etc.
      Alert.alert(
        "File Info",
        `Name: ${file.name}
        Type: ${file.type ?? 'unknown'}
        Size: ${file.size ?? 'unknown'} bytes
        URI: ${file.uri}`
      );

      console.log(file);

      const [copyResult] = await keepLocalCopy({
        files: [
          {
            uri: file.uri,
            fileName: file.name ?? 'fallback-name',
          },
        ],
        destination: 'documentDirectory',
      })
      if (copyResult.status === 'success') {
        // do something with the local copy:
        console.log(copyResult.localUri)
      }

    } catch (err: any) {
      console.warn("Picker error:", err);
    }
  };

  const pickDirectoryFunc = async () => {
    try {
      const directory = await pickDirectory();

      if (directory) {
        Alert.alert(
          "Directory Info",
          `URI: ${directory.uri}`
        );
        console.log("Picked directory:", directory);
      } else {
        Alert.alert("No directory selected");
      }
    } catch (err) {
      console.warn("Directory picker error:", err);
    }
  }
  return (
    <View>
      <View>
        <Text>Pick Files</Text>
        <Button title="📁 Import Mode" onPress={pickImportModeFile} />
        <Text> ---------------- </Text>
        <Button title="📁 Open Mode" onPress={pickOpenModeFile} />
        <Text> ---------------- </Text>
        <Button title="📁 Open a Folder" onPress={async () => {
          await requestStoragePermission();
          pickDirectoryFunc();
        }} />
      </View>
    </View>
  );
};

export default FileReader;
