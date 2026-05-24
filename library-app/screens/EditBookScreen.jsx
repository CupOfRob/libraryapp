import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  ScrollView, ActivityIndicator, StyleSheet, Alert
} from 'react-native';
import { booksApi } from '../api/booksApi';
import { showToast } from '../components/ToastHelper';


export default function EditBookScreen({ route, navigation }) {
  const { book }              = route.params;
  const [form,    setForm]    = useState({
    title:          book.title          ?? '',
    author:         book.author?.name   ?? '',
    genre:          book.genre          ?? book.category?.name ?? '',
    year_published: String(book.year_published ?? ''),
    status:         book.status         ?? 'available',
    description:    book.description    ?? '',
  });
  const [loading, setLoading] = useState(false);
  const [errors,  setErrors]  = useState({});

  const set = (key, val) => {
    setForm(f => ({ ...f, [key]: val }));
    setErrors(e => ({ ...e, [key]: null }));
  };

  const handleUpdate = async () => {
    if (!form.title.trim()) { setErrors({ title: 'Title is required.' }); return; }
    try {
      setLoading(true);
      await booksApi.update(book.id, form);
      Alert.alert('Success', 'Book updated successfully.');
      navigation.navigate('Main', { screen: 'BookList' });
    } catch (err) {
      if (err.response?.status === 422) setErrors(err.response.data.errors ?? {});
      else Alert.alert('Error', 'Something went wrong.');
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
        <Text style={styles.topTitle}>Edit Book</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.container}>
        <View style={styles.editHeader}>
          <Text style={styles.editIcon}>📖</Text>
          <View>
            <Text style={styles.editTitle}>Edit Details</Text>
            <Text style={styles.editSub}>Modify the information below</Text>
          </View>
        </View>
        <View style={styles.divider} />

        {[
          { label: 'Book Title', field: 'title',          placeholder: 'Book title' },
          { label: 'Author',     field: 'author',         placeholder: 'Author name' },
          { label: 'Genre',      field: 'genre',          placeholder: 'Genre' },
          { label: 'Year',       field: 'year_published', placeholder: 'Year published', keyboard: 'numeric' },
        ].map(f => (
          <View key={f.field} style={styles.fieldWrap}>
            <Text style={styles.label}>{f.label}</Text>
            <TextInput
              style={[styles.input, errors[f.field] && styles.inputError]}
              placeholder={f.placeholder}
              placeholderTextColor="#9ca3af"
              keyboardType={f.keyboard ?? 'default'}
              value={form[f.field]}
              onChangeText={v => set(f.field, v)}
            />
            {errors[f.field] ? <Text style={styles.errorText}>{errors[f.field]}</Text> : null}
          </View>
        ))}

        <Text style={styles.label}>Current Status</Text>
        <View style={styles.statusRow}>
          {['available', 'borrowed', 'reserved'].map(s => (
            <TouchableOpacity key={s} style={[styles.statusBtn, form.status === s && styles.statusActive]}
              onPress={() => set('status', s)}>
              <Text style={[styles.statusText, form.status === s && styles.statusTextActive]}>
                {s.charAt(0).toUpperCase() + s.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity style={[styles.btn, loading && styles.btnDisabled]}
          onPress={handleUpdate} disabled={loading}>
          {loading
            ? <ActivityIndicator color="#fff" />
            : <Text style={styles.btnText}>Update Book</Text>}
        </TouchableOpacity>

        <TouchableOpacity style={styles.cancelBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.cancelText}>Cancel</Text>
        </TouchableOpacity>

        <Text style={styles.hint}>
          Updating the book details will synchronize changes across your entire library collection.
        </Text>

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
  editHeader:       { flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 20, marginBottom: 12 },
  editIcon:         { fontSize: 28, backgroundColor: '#EFF6FF', padding: 10, borderRadius: 10 },
  editTitle:        { fontSize: 16, fontWeight: '700', color: '#111827' },
  editSub:          { fontSize: 13, color: '#6b7280' },
  divider:          { height: 1, backgroundColor: '#f3f4f6', marginBottom: 16 },
  fieldWrap:        { marginBottom: 14 },
  label:            { fontSize: 13, fontWeight: '600', color: '#111827', marginBottom: 6 },
  input:            { borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 10, padding: 13, fontSize: 14, color: '#111827', backgroundColor: '#fafafa' },
  inputError:       { borderColor: '#EF4444' },
  errorText:        { color: '#EF4444', fontSize: 12, marginTop: 4 },
  statusRow:        { flexDirection: 'row', gap: 8, marginBottom: 20 },
  statusBtn:        { flex: 1, borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 10, padding: 10, alignItems: 'center' },
  statusActive:     { borderColor: '#3B82F6', backgroundColor: '#EFF6FF' },
  statusText:       { fontSize: 13, color: '#6b7280' },
  statusTextActive: { color: '#3B82F6', fontWeight: '700' },
  btn:              { backgroundColor: '#3B82F6', padding: 15, borderRadius: 12, alignItems: 'center', marginBottom: 10 },
  btnDisabled:      { opacity: 0.6 },
  btnText:          { color: '#fff', fontWeight: '700', fontSize: 15 },
  cancelBtn:        { borderWidth: 1, borderColor: '#e5e7eb', padding: 14, borderRadius: 12, alignItems: 'center', backgroundColor: '#f9fafb', marginBottom: 16 },
  cancelText:       { color: '#6b7280', fontSize: 15 },
  hint:             { fontSize: 12, color: '#9ca3af', textAlign: 'center', lineHeight: 18 },
});