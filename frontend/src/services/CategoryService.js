// src/services/CategoryService.js
import axios from "axios";

const BASE_URL = "http://localhost:8080/api/ucv";

/**
 * Servicio encargado de gestionar las peticiones HTTP relacionadas con la entidad Category.
 */
const CategoryService = {
  getAll: async () => {
    return axios.get(`${BASE_URL}/categoryList`);
  },

  save: async (data) => {
    return axios.post(`${BASE_URL}/categorySave`, data, {
      headers: { "Content-Type": "application/json" },
    });
  },

  update: async (id, data) => {
    return axios.put(`${BASE_URL}/categoryUpdate/${id}`, data, {
      headers: { "Content-Type": "application/json" },
    });
  },

  delete: async (id) => {
    return axios.delete(`${BASE_URL}/categoryDelete/${id}`);
  },
};

export default CategoryService;
