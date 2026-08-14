import apiClient from './apiClient';

// POST /api/chat/session – Tạo phiên chat mới
export const startChatSession = async (title = 'Phiên hỏi đáp về thiên nhiên') => {
  const response = await apiClient.post('/chat/session', { title });
  return response.data;
};

// GET /api/chat/sessions – Lấy tất cả phiên chat của người dùng
export const getUserSessions = async () => {
  const response = await apiClient.get('/chat/sessions');
  return response.data;
};

// GET /api/chat/session/:sessionId – Lấy lịch sử tin nhắn
export const getSessionMessages = async (sessionId) => {
  const response = await apiClient.get(`/chat/session/${sessionId}`);
  return response.data;
};

// POST /api/chat/message – Gửi tin nhắn text
// Backend expects: { sessionId, messageContent }
export const sendMessage = async (sessionId, message) => {
  const response = await apiClient.post('/chat/message', {
    sessionId,
    messageContent: message,
  });
  return response.data;
};

// POST /api/chat/message-with-image – Gửi ảnh + text (nhận diện động vật)
// Backend expects: { sessionId, messageContent, image }
export const sendMessageWithImage = async (sessionId, message, imageFile) => {
  const formData = new FormData();
  formData.append('sessionId', sessionId);
  formData.append('messageContent', message || 'Nhận diện động vật trong ảnh này');
  formData.append('image', imageFile);

  const response = await apiClient.post('/chat/message-with-image', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};

// DELETE /api/chat/session/:sessionId – Xoá phiên chat
export const deleteSession = async (sessionId) => {
  const response = await apiClient.delete(`/chat/session/${sessionId}`);
  return response.data;
};
