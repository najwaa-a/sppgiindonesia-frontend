import api from './api';

export const userService = {
  async list() {
    const { data } = await api.get('/users');
    return data;
  },

  async getRoles() {
    const { data } = await api.get('/users/roles');
    return data;
  },

  async create(payload) {
    const { data } = await api.post('/users', payload);
    return data;
  },

  async update(id, payload) {
    const { data } = await api.patch(`/users/${id}`, payload);
    return data;
  },

  async remove(id) {
    const { data } = await api.delete(`/users/${id}`);
    return data;
  },
};
