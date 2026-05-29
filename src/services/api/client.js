import axios from "axios";

const fallbackBaseUrl = "https://6a195bfa489e47157519d769.mockapi.io";

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || fallbackBaseUrl,
  headers: {
    "Content-Type": "application/json"
  },
  timeout: 15000
});

apiClient.interceptors.request.use((config) => {
  config.metadata = { startedAt: Date.now() };
  return config;
});

apiClient.interceptors.response.use(
  (response) => {
    const duration = Date.now() - response.config.metadata.startedAt;

    if (import.meta.env.DEV) {
      console.info(
        `[API] ${response.config.method?.toUpperCase()} ${response.config.url} - ${duration}ms`
      );
    }

    return response;
  },
  (error) => {
    const status = error.response?.status;
    const fallbackMessage =
      status === 404
        ? "Endpoint MockAPI belum tersedia. Pastikan resource sudah dibuat."
        : "Gagal terhubung ke API. Coba ulangi beberapa saat lagi.";
    const message = error.response?.data?.message || error.message || fallbackMessage;

    return Promise.reject(new Error(status === 404 ? fallbackMessage : message));
  }
);
