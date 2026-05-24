import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  ScrollView, ActivityIndicator, StyleSheet, Alert
} from 'react-native';
import axios from 'axios';
import { useAuth }   from '../hooks/useAuth';
import { BASE_URL }  from '../config';
import { showToast } from '../components/ToastHelper';

const Field = ({ label, value, onChangeText, placeholder, secure, keyboard, error }) => (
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
      onChangeText={onChangeText}
    />
    {error ? <Text style={styles.errorText}>{error}</Text> : null}
  </View>
);

export default function ProfileScreen({ navigation }) {
  const { user, logout, updateUser } = useAuth();

  const [name,        setName]        = useState(user?.name     ?? '');
  const [email,       setEmail]       = useState(user?.email    ?? '');
  const [password,    setPassword]    = useState('');
  const [confirm,     setConfirm]     = useState('');
  const [loading,     setLoading]     = useState(false);
  const [errors,      setErrors]      = useState({});

  const validate = () => {
    const e = {};
    if (!name.trim())  e.name  = 'Name is required.';
    if (!email.trim()) e.email = 'Email is required.';
    if (password && password.length < 8)
      e.password = 'Password must be at least 8 characters.';
    if (password && password !== confirm)
      e.confirm = 'Passwords do not match.';
    return e;
  };

  const handleUpdate = async () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    try {
      setLoading(true);
      const payload = { name, email };
      if (password) {
        payload.password              = password;
        payload.password_confirmation = confirm;
      }
        const updated = await axios.put(
        `${BASE_URL}/api/profile`,
            payload,
        { headers: { 'bypass-tunnel-reminder': 'true' } }
        );
        updateUser(updated.data);
        showToast.success('Profile updated successfully.');
        setPassword('');
        setConfirm('');
    } catch (err) {
      if (err.response?.status === 422) {
        setErrors(err.response.data.errors ?? {});
      } else {
        showToast.error('Something went wrong.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Logout', style: 'destructive', onPress: logout },
    ]);
  };

  return (
    <View style={styles.wrapper}>
      <View style={styles.topBar}>
        <Text style={styles.topTitle}>Profile</Text>
      </View>

      <ScrollView
        style={styles.container}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Avatar */}
        <View style={styles.avatarSection}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {user?.name?.[0]?.toUpperCase() ?? '?'}
            </Text>
          </View>
          <Text style={styles.userName}>{user?.name}</Text>
          <Text style={styles.userEmail}>{user?.email}</Text>
        </View>

        {/* Edit details */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Edit Details</Text>
          <Text style={styles.cardSub}>Update your personal information</Text>

          <Field
            label="Full Name"
            value={name}
            onChangeText={v => { setName(v); setErrors(e => ({ ...e, name: null })); }}
            placeholder="Your full name"
            error={errors.name}
          />
          <Field
            label="Email"
            value={email}
            onChangeText={v => { setEmail(v); setErrors(e => ({ ...e, email: null })); }}
            placeholder="Your email address"
            keyboard="email-address"
            error={errors.email}
          />
        </View>

        {/* Change password */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Change Password</Text>
          <Text style={styles.cardSub}>Leave blank to keep current password</Text>

          <Field
            label="New Password"
            value={password}
            onChangeText={v => { setPassword(v); setErrors(e => ({ ...e, password: null })); }}
            placeholder="Min. 8 characters"
            secure
            error={errors.password}
          />
          <Field
            label="Confirm Password"
            value={confirm}
            onChangeText={v => { setConfirm(v); setErrors(e => ({ ...e, confirm: null })); }}
            placeholder="Repeat new password"
            secure
            error={errors.confirm}
          />
        </View>

        <TouchableOpacity
          style={[styles.btn, loading && styles.btnDisabled]}
          onPress={handleUpdate}
          disabled={loading}
        >
          {loading
            ? <ActivityIndicator color="#fff" />
            : <Text style={styles.btnText}>Save Changes</Text>}
        </TouchableOpacity>

        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>

        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper:       { flex: 1, backgroundColor: '#f9fafb' },
  topBar:        { paddingHorizontal: 16, paddingTop: 56, paddingBottom: 12, borderBottomWidth: 1, borderBottomColor: '#f3f4f6', backgroundColor: '#fff' },
  topTitle:      { fontSize: 18, fontWeight: '700', color: '#111827' },
  container:     { flex: 1, paddingHorizontal: 16 },
  avatarSection: { alignItems: 'center', paddingVertical: 28 },
  avatar:        { width: 80, height: 80, borderRadius: 40, backgroundColor: '#3B82F6', alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  avatarText:    { fontSize: 32, fontWeight: '700', color: '#fff' },
  userName:      { fontSize: 20, fontWeight: '700', color: '#111827', marginBottom: 4 },
  userEmail:     { fontSize: 14, color: '#6b7280' },
  card:          { backgroundColor: '#fff', borderRadius: 16, padding: 16, marginBottom: 16, borderWidth: 1, borderColor: '#e5e7eb' },
  cardTitle:     { fontSize: 15, fontWeight: '700', color: '#111827', marginBottom: 4 },
  cardSub:       { fontSize: 12, color: '#9ca3af', marginBottom: 16 },
  fieldWrap:     { marginBottom: 14 },
  label:         { fontSize: 13, fontWeight: '600', color: '#111827', marginBottom: 6 },
  input:         { borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 10, padding: 12, fontSize: 14, color: '#111827', backgroundColor: '#fafafa' },
  inputError:    { borderColor: '#EF4444' },
  errorText:     { color: '#EF4444', fontSize: 12, marginTop: 4 },
  btn:           { backgroundColor: '#3B82F6', padding: 15, borderRadius: 12, alignItems: 'center', marginBottom: 12 },
  btnDisabled:   { opacity: 0.6 },
  btnText:       { color: '#fff', fontWeight: '700', fontSize: 15 },
  logoutBtn:     { borderWidth: 1, borderColor: '#FCA5A5', padding: 15, borderRadius: 12, alignItems: 'center', backgroundColor: '#FEF2F2' },
  logoutText:    { color: '#EF4444', fontWeight: '700', fontSize: 15 },
});