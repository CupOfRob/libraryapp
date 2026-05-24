import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  ActivityIndicator, StyleSheet, ScrollView,
  KeyboardAvoidingView, Platform
} from 'react-native';
import axios from 'axios';
import { useAuth } from '../hooks/useAuth';
import { BASE_URL } from '../config';

const Field = ({ label, value, onChange, placeholder, secure, keyboard, error }) => (
  <View style={styles.fieldWrap}>
    <Text style={styles.label}>{label}</Text>
    <TextInput
      style={[styles.input, error && styles.inputError]}
      placeholder={placeholder}
      placeholderTextColor="#9ca3af"
      secureTextEntry={secure}
      keyboardType={keyboard ?? 'default'}
      autoCapitalize="none"
      value={value}
      onChangeText={onChange}
    />
    {error ? <Text style={styles.errorText}>{error}</Text> : null}
  </View>
);

const apiErrorMessage = (err) => {
  const status = err.response?.status;
  const body   = err.response?.data;
  if (status === 503 || String(body).includes('Tunnel Unavailable')) {
    return 'API unreachable. Stop Expo, run "npx expo start -c", and set EXPO_PUBLIC_API_URL in library-app/.env to http://YOUR_PC_IP:8000 (not loca.lt).';
  }
  if (!err.response) {
    return `Cannot reach server at ${BASE_URL}. Same Wi‑Fi? Is "php artisan serve --host=0.0.0.0" running?`;
  }
  return body?.message ?? 'Something went wrong. Please try again.';
};

export default function RegisterScreen({ navigation }) {
  const { applySession }        = useAuth();
  const [name,     setName]     = useState('');
  const [email,    setEmail]    = useState('');
  const [password, setPassword] = useState('');
  const [confirm,  setConfirm]  = useState('');
  const [loading,  setLoading]  = useState(false);
  const [errors,   setErrors]   = useState({});

  const validate = () => {
    const e = {};
    if (!name.trim())        e.name     = 'Name is required.';
    if (!email.trim())       e.email    = 'Email is required.';
    if (password.length < 8) e.password = 'Password must be at least 8 characters.';
    if (password !== confirm) e.confirm  = 'Passwords do not match.';
    return e;
  };

  const handleRegister = async () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    try {
      setLoading(true);
      const { data } = await axios.post(
        `${BASE_URL}/api/register`,
        { name, email, password, password_confirmation: confirm },
        { headers: {
            'Content-Type':           'application/json',
            'bypass-tunnel-reminder': 'true',
        }}
      );
      await applySession(data);
    } catch (err) {
      if (err.response?.status === 422) {
        setErrors(err.response.data.errors ?? {});
      } else {
        setErrors({ general: apiErrorMessage(err) });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: '#f3f4f6' }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.headerArea}>
          <View style={styles.logoBox}>
            <Text style={styles.logoIcon}>📖</Text>
          </View>
          <Text style={styles.title}>Create Account</Text>
          <Text style={styles.subtitle}>
            Join the library and start managing your collection.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>New Account</Text>
          <Text style={styles.cardSub}>Fill in your details to get started</Text>

          {errors.general
            ? <Text style={styles.errorBanner}>{errors.general}</Text>
            : null}

          <Field label="Full Name"        value={name}     onChange={setName}
            placeholder="e.g. John Smith"        error={errors.name} />
          <Field label="Email"            value={email}    onChange={setEmail}
            placeholder="name@library.com"       error={errors.email} keyboard="email-address" />
          <Field label="Password"         value={password} onChange={setPassword}
            placeholder="Min. 8 characters"      error={errors.password} secure />
          <Field label="Confirm Password" value={confirm}  onChange={setConfirm}
            placeholder="Repeat your password"   error={errors.confirm} secure />

          <TouchableOpacity
            style={[styles.btn, loading && styles.btnDisabled]}
            onPress={handleRegister}
            disabled={loading}
          >
            {loading
              ? <ActivityIndicator color="#fff" />
              : <Text style={styles.btnText}>Create Account</Text>}
          </TouchableOpacity>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Already have an account?</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Login')}>
            <Text style={styles.loginLink}>  Login</Text>
          </TouchableOpacity>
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
  errorBanner:  { backgroundColor: '#FEF2F2', color: '#DC2626', padding: 12, borderRadius: 8, marginBottom: 16, fontSize: 13 },
  fieldWrap:    { marginBottom: 14 },
  label:        { fontSize: 13, fontWeight: '600', color: '#111827', marginBottom: 6 },
  input:        { borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 10, padding: 12, fontSize: 14, color: '#111827', backgroundColor: '#f9fafb' },
  inputError:   { borderColor: '#EF4444' },
  errorText:    { color: '#EF4444', fontSize: 12, marginTop: 4 },
  btn:          { backgroundColor: '#3B82F6', padding: 15, borderRadius: 10, alignItems: 'center', marginTop: 8 },
  btnDisabled:  { opacity: 0.6 },
  btnText:      { color: '#fff', fontWeight: '700', fontSize: 15 },
  footer:       { flexDirection: 'row', justifyContent: 'center', alignItems: 'center' },
  footerText:   { color: '#6b7280', fontSize: 14 },
  loginLink:    { color: '#3B82F6', fontWeight: '700', fontSize: 14 },
});