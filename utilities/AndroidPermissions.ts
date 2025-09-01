// This is only required for legacy android versions like Android 10 and below
import { PermissionsAndroid, Linking, Platform, Alert } from 'react-native';

export const requestStoragePermission = async () => {
  try {
    const granted = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,

      {
        title: 'Obsidian Vault Access Permission',
        message:
          'This app requires access to your Obsidian Vault' +
          'to read, parse and create tasks with reminders.',
        // buttonNeutral: 'Ask Me Later',
        buttonNegative: 'Cancel',
        buttonPositive: 'OK',
      },
    );
    if (granted === PermissionsAndroid.RESULTS.GRANTED) {
      console.log('You can access the vault');
    } else {
      console.log('Vault permission denied');
    }
  } catch (err) {
    console.warn(err);
  }
};


export const requestAllFilesAccess = async () => {
  if (Platform.OS === 'android') {
    try {
      // Check if we already have the permission
      const granted = await PermissionsAndroid.check(
        'PermissionsAndroid.PERMISSIONS.MANAGE_EXTERNAL_STORAGE'
      );
      
      if (granted) {
        Alert.alert('Success', 'All files access already granted!');
        return true;
      } else {
        // Open settings for user to manually grant permission
        Alert.alert(
          'Permission Needed',
          'Please grant "All files access" permission',
          [
            { text: 'Cancel' },
            { 
              text: 'Open Settings', 
              onPress: () => Linking.openSettings()
            }
          ]
        );
        return false;
      }
    } catch (error) {
      console.log('Error:', error);
      return false;
    }
  }
};

export const requestManageExternalStorage = async () => {
  if (Platform.OS === 'android') {
    try {
      // For MANAGE_EXTERNAL_STORAGE, we can't use normal request()
      // We have to send user to settings manually
      const packageName = 'com.obsidianreminders';
      
      // This should work for most devices
      await Linking.openURL(`android.settings.MANAGE_APP_ALL_FILES_ACCESS_PERMISSION?package=${packageName}`);
      
    } catch (error) {
      // Fallback - open general app settings
      Linking.openSettings();
    }
  }
};