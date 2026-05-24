import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  ScrollView, ActivityIndicator, StyleSheet, Alert
} from 'react-native';
import { booksApi }  from '../api/booksApi';
import { showToast } from '../components/ToastHelper';

// ← Field is OUTSIDE the component
const Field = ({ label, icon, field, placeholder, keyboard, value, onChangeText, error }) => (
  <View style={styles.fieldWrap}>
    <View style={styles.fieldLabel}>
      <Text style={styles.fieldIcon}>{icon}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
    <TextInput
      style={[styles.input, error && styles.inputError]}
      placeholder={placeholder}
      placeholderTextColor="#9ca3af"
      keyboardType={keyboard ?? 'default'}
      value={value}
      onChangeText={onChangeText}
    />
    {error ? <Text style={styles.errorText}>{error}</Text> : null}
  </View>
);

export default function AddBookScreen({ navigation }) {
  const [form,    setForm]    = useState({
    title: '', author: '', genre: '',
    year_published: '', status: 'available', description: ''
  });
  const [loading, setLoading] = useState(false);
  const [errors,  setErrors]  = useState({});

  const set = (key, val) => {
    setForm(f => ({ ...f, [key]: val }));
    setErrors(e => ({ ...e, [key]: null }));
  };

  const validate = () => {
    const e = {};
    if (!form.title.trim())  e.title  = 'Title is required.';
    if (!form.author.trim()) e.author = 'Author is required.';
    return e;
  };

  const handleSave = async () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    try {
      setLoading(true);
      await booksApi.create(form);
      showToast.success('Book saved successfully.');
      navigation.navigate('Home');
    } catch (err) {
  console.log('Add book error:', err.response?.status);
  console.log('Add book data:', JSON.stringify(err.response?.data));
  if (err.response?.status === 422) {
    setErrors(err.response.data.errors ?? {});
  } else {
    showToast.error('Something went wrong.');
  }
  } finally {
        setLoading(false);
      }
  };

  return (
    <View style={styles.wrapper}>
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.back}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.topTitle}>Add New Book</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView
        style={styles.container}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>BOOK DETAILS</Text>
          <Text style={styles.sectionSub}>
            Enter the metadata for the new volume in your collection.
          </Text>
        </View>

        <Field
          label="Book Title" icon="T" placeholder="e.g. The Great Gatsby"
          value={form.title} onChangeText={v => set('title', v)} error={errors.title}
        />
        <Field
          label="Author Name" icon="👤" placeholder="e.g. F. Scott Fitzgerald"
          value={form.author} onChangeText={v => set('author', v)} error={errors.author}
        />
        <Field
          label="Genre" icon="🏷" placeholder="e.g. Classic Literature"
          value={form.genre} onChangeText={v => set('genre', v)} error={errors.genre}
        />
        <Field
          label="Year Published" icon="📅" placeholder="e.g. 1925"
          keyboard="numeric" value={form.year_published}
          onChangeText={v => set('year_published', v)} error={errors.year_published}
        />

        <View style={styles.fieldWrap}>
          <View style={styles.fieldLabel}>
            <Text style={styles.fieldIcon}>⊙</Text>
            <Text style={styles.label}>Availability Status</Text>
          </View>
          <View style={styles.statusRow}>
            {['available', 'borrowed', 'reserved'].map(s => (
              <TouchableOpacity
                key={s}
                style={[styles.statusBtn, form.status === s && styles.statusBtnActive]}
                onPress={() => set('status', s)}
              >
                <Text style={[styles.statusText, form.status === s && styles.statusTextActive]}>
                  {s.charAt(0).toUpperCase() + s.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.fieldWrap}>
          <View style={styles.fieldLabel}>
            <Text style={styles.fieldIcon}>📝</Text>
            <Text style={styles.label}>Description</Text>
          </View>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Brief description of the book..."
            placeholderTextColor="#9ca3af"
            multiline
            numberOfLines={4}
            value={form.description}
            onChangeText={v => set('description', v)}
          />
        </View>

        <TouchableOpacity
          style={[styles.btn, loading && styles.btnDisabled]}
          onPress={handleSave}
          disabled={loading}
        >
          {loading
            ? <ActivityIndicator color="#fff" />
            : <Text style={styles.btnText}>Save Book</Text>}
        </TouchableOpacity>

        <TouchableOpacity style={styles.cancelBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.cancelText}>Cancel</Text>
        </TouchableOpacity>

        <View style={styles.notice}>
          <Text style={styles.noticeText}>
            ⓘ  Make sure to double-check the ISBN and Publication Year for accurate library indexing and record keeping.
          </Text>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper:          { flex: 1, backgroundColor: '#fff' },
  topBar:           { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingTop: 56, paddingBottom: 12, borderBottomWidth: 1, borderBottomColor: '#f3f4f6' },
  back:             { fontSize: 28, color: '#111827', marginRight: 8 },
  topTitle:         { flex: 1, fontSize: 18, fontWeight: '700', color: '#111827', textAlign: 'center' },
  container:        { flex: 1, paddingHorizontal: 16 },
  section:          { marginTop: 20, marginBottom: 16 },
  sectionTitle:     { fontSize: 11, fontWeight: '700', color: '#9ca3af', letterSpacing: 1.5 },
  sectionSub:       { fontSize: 12, color: '#9ca3af', marginTop: 4 },
  fieldWrap:        { marginBottom: 16 },
  fieldLabel:       { flexDirection: 'row', alignItems: 'center', marginBottom: 6, gap: 6 },
  fieldIcon:        { fontSize: 14, color: '#3B82F6', fontWeight: '700', width: 18 },
  label:            { fontSize: 13, fontWeight: '600', color: '#111827' },
  input:            { borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 10, padding: 13, fontSize: 14, color: '#111827', backgroundColor: '#fafafa' },
  textArea:         { height: 100, textAlignVertical: 'top' },
  inputError:       { borderColor: '#EF4444' },
  errorText:        { color: '#EF4444', fontSize: 12, marginTop: 4 },
  statusRow:        { flexDirection: 'row', gap: 8 },
  statusBtn:        { flex: 1, borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 10, padding: 10, alignItems: 'center', backgroundColor: '#fafafa' },
  statusBtnActive:  { borderColor: '#3B82F6', backgroundColor: '#EFF6FF' },
  statusText:       { fontSize: 13, color: '#6b7280', fontWeight: '500' },
  statusTextActive: { color: '#3B82F6', fontWeight: '700' },
  btn:              { backgroundColor: '#3B82F6', padding: 15, borderRadius: 12, alignItems: 'center', marginTop: 8 },
  btnDisabled:      { opacity: 0.6 },
  btnText:          { color: '#fff', fontWeight: '700', fontSize: 15 },
  cancelBtn:        { borderWidth: 1, borderColor: '#e5e7eb', padding: 14, borderRadius: 12, alignItems: 'center', marginTop: 10, backgroundColor: '#f9fafb' },
  cancelText:       { color: '#6b7280', fontSize: 15 },
  notice:           { backgroundColor: '#f9fafb', borderRadius: 10, padding: 14, marginTop: 16, borderWidth: 1, borderColor: '#e5e7eb' },
  noticeText:       { fontSize: 12, color: '#6b7280', lineHeight: 18 },
});