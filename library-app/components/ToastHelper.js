import Toast from 'react-native-toast-message';

export const showToast = {
  success: (message) => Toast.show({
    type:   'success',
    text1:  'Success',
    text2:  message,
    position: 'bottom',
    visibilityTime: 3000,
  }),
  error: (message) => Toast.show({
    type:   'error',
    text1:  'Error',
    text2:  message,
    position: 'bottom',
    visibilityTime: 4000,
  }),
  info: (message) => Toast.show({
    type:   'info',
    text1:  'Info',
    text2:  message,
    position: 'bottom',
    visibilityTime: 3000,
  }),
};