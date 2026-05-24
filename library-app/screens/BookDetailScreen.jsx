import React, { useEffect, useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, ActivityIndicator, Alert
} from 'react-native';
import { booksApi } from '../api/booksApi';

export default function BookDetailScreen({ route, navigation }) {
  const { id }                  = route.params;
  const [book,    setBook]      = useState(null);
  const [loading, setLoading]   = useState(true);

  useEffect(() => {
    booksApi.show(id).then(setBook).finally(() => setLoading(false));
  }, [id]);

  const handleDelete = () => {
    Alert.alert('Are you sure?',
      'Are you sure you want to delete this book? This action cannot be undone and the record will be lost.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Yes, Delete', style: 'destructive', onPress: async () => {
          await booksApi.delete(id);
          navigation.navigate('Main', { screen: 'BookList' });
        }},
      ]
    );
  };

  if (loading) return <ActivityIndicator style={{ flex: 1 }} color="#3B82F6" />;
  if (!book)   return <Text style={{ flex: 1, textAlign: 'center', marginTop: 40 }}>Book not found.</Text>;

  return (
    <View style={styles.wrapper}>
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.back}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.topTitle}>Book Details</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Cover */}
        <View style={styles.coverArea}>
          <View style={[styles.statusPill, book.status === 'available' ? styles.pillGreen : styles.pillAmber]}>
            <Text style={[styles.pillText, book.status === 'available' ? styles.pillTextGreen : styles.pillTextAmber]}>
              ⊙ {book.status === 'available' ? 'Available' : 'Borrowed'}
            </Text>
          </View>
          <View style={styles.coverBox}>
            <Text style={styles.coverLetter}>{book.title?.[0]}</Text>
          </View>
        </View>

        {/* Info card */}
        <View style={styles.infoCard}>
          <Text style={styles.bookTitle}>{book.title}</Text>
          <Text style={styles.bookAuthor}>👤 {book.author?.name}</Text>

          <View style={styles.divider} />
          {[
            { icon: '🏷', label: 'Genre',          value: book.category?.name ?? book.genre ?? '—' },
            { icon: '📅', label: 'Year Published',  value: book.year_published ?? '—' },
            { icon: 'ⓘ',  label: 'Current Status',  value: book.status },
          ].map(row => (
            <View key={row.label} style={styles.infoRow}>
              <View style={styles.infoLeft}>
                <Text style={styles.infoIcon}>{row.icon}</Text>
                <Text style={styles.infoLabel}>{row.label}</Text>
              </View>
              <Text style={styles.infoValue}>{String(row.value)}</Text>
            </View>
          ))}
        </View>

        {/* About */}
        {book.description ? (
          <View style={styles.aboutSection}>
            <Text style={styles.aboutTitle}>ABOUT THE BOOK</Text>
            <View style={styles.aboutCard}>
              <Text style={styles.aboutText}>{book.description}</Text>
            </View>
          </View>
        ) : null}

                {/* Buttons — only show if current user owns this book */}
    <View style={styles.btnArea}>
    {book.is_owner && (
        <>
        <TouchableOpacity style={styles.editBtn}
            onPress={() => navigation.navigate('EditBook', { book })}>
            <Text style={styles.editBtnText}>Edit Book</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.deleteBtn} onPress={handleDelete}>
            <Text style={styles.deleteBtnText}>Delete Book</Text>
        </TouchableOpacity>
        </>
    )}
    {!book.is_owner && (
        <View style={styles.notOwnerBox}>
        <Text style={styles.notOwnerText}>
            👁  Added by another user. You can view but not edit this book.
        </Text>
        </View>
    )}
    </View>

        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper:       { flex: 1, backgroundColor: '#fff' },
  topBar:        { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingTop: 56, paddingBottom: 12, borderBottomWidth: 1, borderBottomColor: '#f3f4f6' },
  back:          { fontSize: 28, color: '#111827', marginRight: 8 },
  topTitle:      { flex: 1, fontSize: 18, fontWeight: '700', color: '#111827', textAlign: 'center' },
  coverArea:     { backgroundColor: '#f3f4f6', alignItems: 'center', paddingVertical: 32, position: 'relative' },
  statusPill:    { position: 'absolute', top: 16, right: 16, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 },
  pillGreen:     { backgroundColor: '#D1FAE5' },
  pillAmber:     { backgroundColor: '#FEF3C7' },
  pillText:      { fontSize: 12, fontWeight: '600' },
  pillTextGreen: { color: '#065F46' },
  pillTextAmber: { color: '#92400E' },
  coverBox:      { width: 120, height: 160, backgroundColor: '#dbeafe', borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  coverLetter:   { fontSize: 52, fontWeight: '700', color: '#3B82F6' },
  infoCard:      { margin: 16, borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 16, padding: 16 },
  bookTitle:     { fontSize: 20, fontWeight: '700', color: '#111827', marginBottom: 4 },
  bookAuthor:    { fontSize: 14, color: '#6b7280', marginBottom: 12 },
  divider:       { height: 1, backgroundColor: '#f3f4f6', marginBottom: 12 },
  infoRow:       { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#f9fafb' },
  infoLeft:      { flexDirection: 'row', alignItems: 'center', gap: 8 },
  infoIcon:      { fontSize: 16 },
  infoLabel:     { fontSize: 14, color: '#6b7280' },
  infoValue:     { fontSize: 14, fontWeight: '700', color: '#111827', textTransform: 'capitalize' },
  aboutSection:  { marginHorizontal: 16 },
  aboutTitle:    { fontSize: 11, fontWeight: '700', color: '#9ca3af', letterSpacing: 1.5, marginBottom: 8 },
  aboutCard:     { borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 12, padding: 14 },
  aboutText:     { fontSize: 14, color: '#374151', lineHeight: 22 },
  btnArea:       { padding: 16, gap: 10 },
  editBtn:       { backgroundColor: '#3B82F6', padding: 15, borderRadius: 12, alignItems: 'center' },
  editBtnText:   { color: '#fff', fontWeight: '700', fontSize: 15 },
  deleteBtn:     { backgroundColor: '#EF4444', padding: 15, borderRadius: 12, alignItems: 'center' },
  deleteBtnText: { color: '#fff', fontWeight: '700', fontSize: 15 },
  notOwnerBox:  { backgroundColor: '#F9FAFB', borderRadius: 12, padding: 16, borderWidth: 1, borderColor: '#e5e7eb' },
  notOwnerText: { fontSize: 13, color: '#6b7280', textAlign: 'center', lineHeight: 20 },
});