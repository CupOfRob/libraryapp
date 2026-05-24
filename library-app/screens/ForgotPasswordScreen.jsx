import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  ActivityIndicator, StyleSheet, KeyboardAvoidingView, Platform
} from 'react-native';
import axios from 'axios';
import { BASE_URL } from '../config';

export default function ForgotPasswordScreen({ navigation }) {
  const [email,   setEmail]   = useState('');
  const [loading, setLoading] = useState(false);
  const [sent,    setSent]    = useState(false);
  const [error,   setError]   = useState('');

  const handleSubmit = async () => {
    if (!email.trim()) { setError('Please enter your email address.'); return; }
    try {
      setLoading(true);
      setError('');
      await axios.post(
        `${BASE_URL}/api/forgot-password`,
        { email },
        { headers: { 'bypass-tunnel-reminder': 'true' } }
      );
      setSent(true);
    } catch (err) {
      setError(err.response?.data?.message ?? 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
        <Text style={styles.backText}>‹ Back to Login</Text>
      </TouchableOpacity>

      <View style={styles.logoBox}>
        <Text style={styles.logoIcon}>🔑</Text>
      </View>

      <Text style={styles.title}>Forgot Password</Text>
      <Text style={styles.subtitle}>
        Enter your email and we'll send you a reset link.
      </Text>

      {sent ? (
        <View style={styles.successBox}>
          <Text style={styles.successText}>
            ✅ Reset link sent! Check your email inbox.
          </Text>
          <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate('Login')}>
            <Text style={styles.btnText}>Back to Login</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.card}>
          {error ? <Text style={styles.error}>{error}</Text> : null}

          <Text style={styles.label}>Email Address</Text>
          <TextInput
            style={[styles.input, error && styles.inputError]}
            placeholder="name@library.com"
            placeholderTextColor="#9ca3af"
            autoCapitalize="none"
            keyboardType="email-address"
            value={email}
            onChangeText={v => { setEmail(v); setError(''); }}
          />

          <TouchableOpacity
            style={[styles.btn, loading && styles.btnDisabled]}
            onPress={handleSubmit}
            disabled={loading}
          >
            {loading
              ? <ActivityIndicator color="#fff" />
              : <Text style={styles.btnText}>Send Reset Link</Text>}
          </TouchableOpacity>
        </View>
      )}
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container:   { flex: 1, backgroundColor: '#f3f4f6', padding: 24, paddingTop: 60 },
  backBtn:     { marginBottom: 32 },
  backText:    { color: '#3B82F6', fontSize: 14, fontWeight: '600' },
  logoBox:     { width: 72, height: 72, backgroundColor: '#dbeafe', borderRadius: 18, alignItems: 'center', justifyContent: 'center', marginBottom: 16, alignSelf: 'center' },
  logoIcon:    { fontSize: 32 },
  title:       { fontSize: 24, fontWeight: '700', color: '#111827', textAlign: 'center', marginBottom: 8 },
  subtitle:    { fontSize: 14, color: '#6b7280', textAlign: 'center', lineHeight: 20, marginBottom: 28 },
  card:        { backgroundColor: '#fff', borderRadius: 16, padding: 20, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 8, elevation: 2 },
  error:       { backgroundColor: '#FEF2F2', color: '#DC2626', padding: 12, borderRadius: 8, marginBottom: 16, fontSize: 13 },
  label:       { fontSize: 13, fontWeight: '600', color: '#111827', marginBottom: 6 },
  input:       { borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 10, padding: 12, fontSize: 14, color: '#111827', backgroundColor: '#f9fafb', marginBottom: 16 },
  inputError:  { borderColor: '#EF4444' },
  btn:         { backgroundColor: '#3B82F6', padding: 15, borderRadius: 10, alignItems: 'center' },
  btnDisabled: { opacity: 0.6 },
  btnText:     { color: '#fff', fontWeight: '700', fontSize: 15 },
  successBox:  { backgroundColor: '#fff', borderRadius: 16, padding: 24, alignItems: 'center', gap: 20 },
  successText: { fontSize: 15, color: '#065F46', textAlign: 'center', lineHeight: 22 },
});