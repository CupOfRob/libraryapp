import React, { useState, useCallback } from 'react';
import {
  View, Text, FlatList, TouchableOpacity,
  StyleSheet, RefreshControl, Alert
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { booksApi }       from '../api/booksApi';
import { useDebounce }    from '../hooks/useDebounce';
import { showToast }      from '../components/ToastHelper';
import SkeletonLoader     from '../components/SkeletonLoader';
import BookCard           from '../components/BookCard';
import SearchBar          from '../components/SearchBar';
import FilterBar          from '../components/FilterBar';

export default function BookListScreen({ navigation }) {
  const [books,      setBooks]      = useState([]);
  const [loading,    setLoading]    = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [query,      setQuery]      = useState('');
  const debouncedQuery = useDebounce(query, 300);
  const [filters, setFilters] = useState({ status: '' });

  useFocusEffect(useCallback(() => { fetchBooks(); }, [debouncedQuery, filters]));

  const fetchBooks = async () => {
    try {
      const res = await booksApi.list({ search: debouncedQuery, status: filters.status });
      setBooks(Array.isArray(res) ? res : res.data ?? []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleDelete = (id, title) => {
    Alert.alert(
      'Are you sure?',
      `Are you sure you want to delete "${title}"? This action cannot be undone and the record will be lost.`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Yes, Delete', style: 'destructive', onPress: async () => {
          await booksApi.delete(id);
          showToast.success('Book deleted successfully.');
          fetchBooks();
        }},
      ]
    );
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.coverBox}>
        <Text style={styles.coverText}>{item.title?.[0] ?? '?'}</Text>
      </View>
      <View style={styles.info}>
        <Text style={styles.bookTitle} numberOfLines={1}>{item.title}</Text>
        <Text style={styles.author} numberOfLines={1}>{item.author?.name}</Text>
        <View style={[styles.badge, item.status === 'available' ? styles.badgeGreen : styles.badgeAmber]}>
          <Text style={[styles.badgeText, item.status === 'available' ? styles.badgeTextGreen : styles.badgeTextAmber]}>
            {item.status === 'available' ? 'Available' : 'Borrowed'}
          </Text>
        </View>
      </View>
      <View style={styles.actions}>
        <TouchableOpacity onPress={() => navigation.navigate('BookDetail', { id: item.id })}>
          <Text style={styles.actionBtn}>👁</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('EditBook', { book: item })}>
          <Text style={styles.actionBtn}>✏️</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => handleDelete(item.id, item.title)}>
          <Text style={styles.deleteBtn}>🗑</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

        return (
    <View style={styles.wrapper}>
        <View style={styles.topBar}>
        <Text style={styles.topTitle}>Book List</Text>
        </View>

        <SearchBar
        value={query}
        onChangeText={setQuery}
        placeholder="Search books by title or author..."
        />

        <FilterBar
        filters={filters}
        onChange={setFilters}
        />

        {loading
        ? <SkeletonLoader />
        : (
            <FlatList
            data={books}
            keyExtractor={item => String(item.id)}
            keyboardShouldPersistTaps="handled"
            keyboardDismissMode="none"
            renderItem={({ item }) => (
                <BookCard
                book={item}
                onPress={() => navigation.navigate('BookDetail', { id: item.id })}
                onEdit={() => navigation.navigate('EditBook', { book: item })}
                onDelete={() => handleDelete(item.id, item.title)}
                />
            )}
            contentContainerStyle={styles.list}
            refreshControl={
                <RefreshControl refreshing={refreshing}
                onRefresh={() => { setRefreshing(true); fetchBooks(); }} />
            }
            ListEmptyComponent={
                <Text style={styles.empty}>No books found.</Text>
            }
            ListFooterComponent={
                books.length > 0
                ? <Text style={styles.count}>Showing {books.length} books</Text>
                : null
            }
            />
        )
        }
        <TouchableOpacity style={styles.fab}
        onPress={() => navigation.navigate('AddBook')}>
        <Text style={styles.fabText}>+</Text>
        </TouchableOpacity>
    </View>
    );
}

const styles = StyleSheet.create({
  wrapper:        { flex: 1, backgroundColor: '#fff' },
  topBar:         { paddingHorizontal: 16, paddingTop: 56, paddingBottom: 12, borderBottomWidth: 1, borderBottomColor: '#f3f4f6' },
  topTitle:       { fontSize: 18, fontWeight: '700', color: '#111827' },
  searchRow:      { flexDirection: 'row', alignItems: 'center', margin: 16, backgroundColor: '#f3f4f6', borderRadius: 12, paddingHorizontal: 14 },
  searchIcon:     { fontSize: 16, marginRight: 8 },
  searchInput:    { flex: 1, paddingVertical: 12, fontSize: 14, color: '#111827' },
  list:           { paddingHorizontal: 16, paddingBottom: 100 },
  card:           { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 14, padding: 14, marginBottom: 10, gap: 12 },
  coverBox:       { width: 52, height: 68, backgroundColor: '#dbeafe', borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  coverText:      { fontSize: 22, fontWeight: '700', color: '#3B82F6' },
  info:           { flex: 1 },
  bookTitle:      { fontSize: 14, fontWeight: '700', color: '#111827', marginBottom: 2 },
  author:         { fontSize: 12, color: '#6b7280', marginBottom: 6 },
  badge:          { alignSelf: 'flex-start', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 6 },
  badgeGreen:     { backgroundColor: '#D1FAE5' },
  badgeAmber:     { backgroundColor: '#FEF3C7' },
  badgeText:      { fontSize: 11, fontWeight: '600' },
  badgeTextGreen: { color: '#065F46' },
  badgeTextAmber: { color: '#92400E' },
  actions:        { gap: 10 },
  actionBtn:      { fontSize: 18 },
  deleteBtn:      { fontSize: 18 },
  count:          { textAlign: 'center', color: '#9ca3af', fontSize: 13, fontStyle: 'italic', marginTop: 10, marginBottom: 20 },
  empty:          { textAlign: 'center', color: '#9ca3af', marginTop: 60, fontSize: 14 },
  fab:            { position: 'absolute', bottom: 90, right: 20, width: 56, height: 56, backgroundColor: '#3B82F6', borderRadius: 28, alignItems: 'center', justifyContent: 'center', shadowColor: '#000', shadowOpacity: 0.2, shadowRadius: 8, elevation: 5 },
  fabText:        { color: '#fff', fontSize: 28, lineHeight: 32 },
});