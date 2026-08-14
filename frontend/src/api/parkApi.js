import apiClient from './apiClient';

// GET /api/parks – Lấy toàn bộ danh sách vườn quốc gia
export const getAllParks = async () => {
  const response = await apiClient.get('/parks');
  return response.data;
};

// GET /api/parks/:id – Lấy chi tiết một vườn
export const getParkById = async (id) => {
  const response = await apiClient.get(`/parks/${id}`);
  return response.data;
};

// POST /api/parks – Tạo vườn mới (Admin)
export const createPark = async (parkData) => {
  const response = await apiClient.post('/parks', parkData);
  return response.data;
};

// PUT /api/parks/:id – Cập nhật vườn (Admin)
export const updatePark = async (id, parkData) => {
  const response = await apiClient.put(`/parks/${id}`, parkData);
  return response.data;
};

// DELETE /api/parks/:id – Xoá vườn (Admin)
export const deletePark = async (id) => {
  const response = await apiClient.delete(`/parks/${id}`);
  return response.data;
};

// GET /api/park-animals – Lấy động vật theo vườn
export const getAnimalsByPark = async (parkId) => {
  const response = await apiClient.get(`/park-animals/${parkId}`);
  return response.data;
};
