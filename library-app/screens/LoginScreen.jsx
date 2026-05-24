import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  ActivityIndicator, StyleSheet, KeyboardAvoidingView,
  Platform, ScrollView
} from 'react-native';
import { useAuth } from '../hooks/useAuth';
import { BASE_URL } from '../config';

export default function LoginScreen({ navigation }) {
  const { login }               = useAuth();
  const [email,    setEmail]    = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error,    setError]    = useState('');
  const [loading,  setLoading]  = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      setError('Please enter your email and password.');
      return;
    }
    try {
      setError('');
      setLoading(true);
      await login(email, password);
    } catch (err) {
      const body = err.response?.data;
      let msg;
      if (err.response?.status === 503 || String(body).includes('Tunnel Unavailable')) {
        msg = 'API unreachable. Restart Expo with -c and use your PC LAN IP in library-app/.env (not loca.lt).';
      } else if (!err.response) {
        msg = `Cannot reach server at ${BASE_URL}. Same Wi‑Fi? Is the API running?`;
      } else {
        msg = body?.errors?.email?.[0]
           ?? body?.message
           ?? 'Invalid credentials. Please try again.';
      }
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: '#f3f4f6' }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scroll}>
        {/* Header */}
        <View style={styles.headerArea}>
          <View style={styles.logoBox}>
            <Text style={styles.logoIcon}>📖</Text>
          </View>
          <Text style={styles.title}>Library Login</Text>
          <Text style={styles.subtitle}>
            Access your personalized library dashboard and manage your collection.
          </Text>
        </View>

        {/* Card */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Welcome Back</Text>
          <Text style={styles.cardSub}>Enter your credentials to continue</Text>

          {error ? <Text style={styles.error}>{error}</Text> : null}

          <Text style={styles.label}>Username or Email</Text>
          <View style={styles.inputRow}>
            <Text style={styles.inputIcon}>✉️</Text>
            <TextInput
              style={styles.input}
              placeholder="name@library.com"
              placeholderTextColor="#9ca3af"
              autoCapitalize="none"
              keyboardType="email-address"
              value={email}
              onChangeText={setEmail}
            />
          </View>

          <Text style={styles.label}>Password</Text>
          <View style={styles.inputRow}>
            <Text style={styles.inputIcon}>🔒</Text>
            <TextInput
              style={styles.input}
              placeholder="••••••••"
              placeholderTextColor="#9ca3af"
              secureTextEntry={!showPass}
              value={password}
              onChangeText={setPassword}
            />
            <TouchableOpacity onPress={() => setShowPass(!showPass)}>
              <Text style={styles.inputIcon}>{showPass ? '🙈' : '👁️'}</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.forgotRow}
            onPress={() => navigation.navigate('ForgotPassword')}>
            <Text style={styles.forgot}>Forgot Password?</Text>
            </TouchableOpacity>

          <TouchableOpacity
            style={[styles.btn, loading && styles.btnDisabled]}
            onPress={handleLogin}
            disabled={loading}
          >
            {loading
              ? <ActivityIndicator color="#fff" />
              : <Text style={styles.btnText}>→  Login  ›</Text>}
          </TouchableOpacity>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <View style={styles.divider}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>NEW HERE?</Text>
            <View style={styles.dividerLine} />
          </View>
          <TouchableOpacity style={styles.createBtn}
            onPress={() => navigation.navigate('Register')}>
            <Text style={styles.createText}>👤  Create Account</Text>
            </TouchableOpacity>
          <View style={styles.links}>
            <TouchableOpacity><Text style={styles.link}>⊙ Support</Text></TouchableOpacity>
            <Text style={styles.dot}>•</Text>
            <TouchableOpacity><Text style={styles.link}>Privacy Policy</Text></TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  scroll:       { flexGrow: 1, padding: 24, paddingTop: 60 },
  headerArea:   { alignItems: 'center', marginBottom: 24 },
  logoBox:      { width: 72, height: 72, backgroundColor: '#dbeafe', borderRadius: 18, alignItems: 'center', justifyContent: 'center', marginBottom: 14 },
  logoIcon:     { fontSize: 32 },
  title:        { fontSize: 26, fontWeight: '700', color: '#111827', marginBottom: 8 },
  subtitle:     { fontSize: 14, color: '#6b7280', textAlign: 'center', lineHeight: 20 },
  card:         { backgroundColor: '#fff', borderRadius: 16, padding: 20, marginBottom: 20, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 8, elevation: 2 },
  cardTitle:    { fontSize: 18, fontWeight: '700', color: '#111827', marginBottom: 4 },
  cardSub:      { fontSize: 13, color: '#6b7280', marginBottom: 20 },
  error:        { backgroundColor: '#FEF2F2', color: '#DC2626', padding: 12, borderRadius: 8, marginBottom: 16, fontSize: 13 },
  label:        { fontSize: 13, fontWeight: '600', color: '#111827', marginBottom: 6 },
  inputRow:     { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 10, paddingHorizontal: 12, marginBottom: 14, backgroundColor: '#f9fafb' },
  inputIcon:    { fontSize: 16, marginRight: 8 },
  input:        { flex: 1, paddingVertical: 12, fontSize: 14, color: '#111827' },
  forgotRow:    { alignItems: 'flex-end', marginBottom: 20 },
  forgot:       { color: '#3B82F6', fontSize: 13, fontWeight: '600' },
  btn:          { backgroundColor: '#3B82F6', padding: 15, borderRadius: 10, alignItems: 'center' },
  btnDisabled:  { opacity: 0.6 },
  btnText:      { color: '#fff', fontWeight: '700', fontSize: 15 },
  footer:       { alignItems: 'center' },
  divider:      { flexDirection: 'row', alignItems: 'center', width: '100%', marginBottom: 14 },
  dividerLine:  { flex: 1, height: 1, backgroundColor: '#e5e7eb' },
  dividerText:  { fontSize: 11, color: '#9ca3af', marginHorizontal: 10, letterSpacing: 1 },
  createBtn:    { width: '100%', borderWidth: 1, borderColor: '#bfdbfe', borderRadius: 10, padding: 14, alignItems: 'center', backgroundColor: '#eff6ff', marginBottom: 16 },
  createText:   { color: '#3B82F6', fontWeight: '600', fontSize: 14 },
  links:        { flexDirection: 'row', alignItems: 'center', gap: 8 },
  link:         { color: '#6b7280', fontSize: 13 },
  dot:          { color: '#9ca3af' },
});