import { AuthProvider } from './hooks/useAuth';
import AppNavigator     from './navigation/AppNavigator';
import Toast            from 'react-native-toast-message';

export default function App() {
  return (
    <AuthProvider>
      <AppNavigator />
      <Toast />
    </AuthProvider>
  );
}