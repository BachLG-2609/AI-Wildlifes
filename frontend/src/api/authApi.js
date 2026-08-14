import apiClient from "./apiClient";

// POST /api/auth/register – Đăng ký tài khoản mới
export const register = async ({ username, email, password }) => {
  const response = await apiClient.post("/auth/register", {
    username,
    email,
    password,
  });
  return response.data;
};

// POST /api/auth/login – Đăng nhập
export const login = async ({ email, password }) => {
  const response = await apiClient.post("/auth/login", { email, password });
  const { token, user } = response.data;

  // Lưu token & user vào localStorage
  if (token) {
    localStorage.setItem("wildeco_token", token);
    localStorage.setItem("wildeco_user", JSON.stringify(user));
  }

  return response.data;
};

// POST /api/auth/logout – Đăng xuất
export const logout = async () => {
  try {
    await apiClient.post("/auth/logout");
  } finally {
    localStorage.removeItem("wildeco_token");
    localStorage.removeItem("wildeco_user");
  }
};

// PUT /api/auth/change-password – Đổi mật khẩu
export const changePassword = async ({ oldPassword, newPassword }) => {
  const response = await apiClient.put("/auth/change-password", {
    oldPassword,
    newPassword,
  });
  return response.data;
};

// Helper: Lấy thông tin user hiện tại từ localStorage
export const getCurrentUser = () => {
  const user = localStorage.getItem("wildeco_user");
  return user ? JSON.parse(user) : null;
};

// Helper: Kiểm tra đã đăng nhập chưa
export const isAuthenticated = () => {
  return !!localStorage.getItem("wildeco_token");
};
