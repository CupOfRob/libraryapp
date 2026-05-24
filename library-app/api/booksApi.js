import axios from 'axios';
import { BASE_URL } from '../config';

export const booksApi = {
  list: (params) =>
    axios.get(`${BASE_URL}/api/books`, {
      params,
      headers: { 'bypass-tunnel-reminder': 'true' }
    }).then(r => r.data),

  show: (id) =>
    axios.get(`${BASE_URL}/api/books/${id}`, {
      headers: { 'bypass-tunnel-reminder': 'true' }
    }).then(r => r.data),

  create: (data) =>
    axios.post(`${BASE_URL}/api/books`, data, {
      headers: { 'bypass-tunnel-reminder': 'true' }
    }).then(r => r.data),

  update: (id, data) =>
    axios.put(`${BASE_URL}/api/books/${id}`, data, {
      headers: { 'bypass-tunnel-reminder': 'true' }
    }).then(r => r.data),

  delete: (id) =>
    axios.delete(`${BASE_URL}/api/books/${id}`, {
      headers: { 'bypass-tunnel-reminder': 'true' }
    }),

  stats: () =>
    axios.get(`${BASE_URL}/api/books/stats`, {
      headers: { 'bypass-tunnel-reminder': 'true' }
    }).then(r => r.data),
};