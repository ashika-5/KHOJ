import axios, {
  type AxiosError,
  type InternalAxiosRequestConfig,
} from "axios";

import {
  getAccessToken,
  getRefreshToken,
  getRememberMe,
  saveTokens,
  clearTokens,
} from "../Features/Auth/Login/utils/tokenStorage";

interface RetryRequest
  extends InternalAxiosRequestConfig {
  _retry?: boolean;
}

interface RefreshResponse {
  access: string;
  refresh?: string;
}

// const API_URL =
//   import.meta.env.VITE_API_URL ||
//   "https://offer-platform-backend.onrender.com/api/v1";

// const apiClient = axios.create({
//   baseURL: API_URL,
// });

const refreshClient = axios.create({
  baseURL: API_URL,
});

let isRefreshing = false;

let failedQueue: Array<{
  resolve: (token: string) => void;
  reject: (error: unknown) => void;
}> = [];

const processQueue = (
  error: unknown,
  token: string | null = null
) => {
  failedQueue.forEach((promise) => {
    if (error) {
      promise.reject(error);
    } else if (token) {
      promise.resolve(token);
    }
  });

  failedQueue = [];
};

// =========================
// Request Interceptor
// =========================

apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const accessToken = getAccessToken();

    // console.log("Interceptor token:", accessToken);

    if (accessToken) {
      config.headers.set(
        "Authorization",
        `Bearer ${accessToken}`
      );
    }

    // Allow Axios to automatically set multipart/form-data
    if (config.data instanceof FormData) {
      config.headers.delete("Content-Type");
    } else {
      config.headers.set(
        "Content-Type",
        "application/json"
      );
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// =========================
// Response Interceptor
// =========================

apiClient.interceptors.response.use(
  (response) => response,

  async (error: AxiosError) => {
    const originalRequest =
      error.config as RetryRequest;

    if (!originalRequest) {
      return Promise.reject(error);
    }

    const status = error.response?.status;

    const isAuthRequest =
      originalRequest.url?.includes(
        "/user/auth/login/"
      ) ||
      originalRequest.url?.includes(
        "/user/auth/google/"
      ) ||
      originalRequest.url?.includes(
        "/user/token/refresh/"
      ) ||
      originalRequest.url?.includes(
        "/user/token/verify/"
      );

    if (
      status !== 401 ||
      originalRequest._retry ||
      isAuthRequest
    ) {
      return Promise.reject(error);
    }

    const refreshToken = getRefreshToken();

    if (!refreshToken) {
      clearTokens();
      window.location.replace("/login");
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    if (isRefreshing) {
      return new Promise((resolve, reject) => {
        failedQueue.push({
          resolve: (token: string) => {
            originalRequest.headers.set(
              "Authorization",
              `Bearer ${token}`
            );

            resolve(apiClient(originalRequest));
          },
          reject,
        });
      });
    }

    isRefreshing = true;

    try {
      const { data } =
        await refreshClient.post<RefreshResponse>(
          "/user/token/refresh/",
          {
            refresh: refreshToken,
          }
        );

      saveTokens(
        data.access,
        data.refresh ?? refreshToken,
        getRememberMe()
      );

      processQueue(null, data.access);

      originalRequest.headers.set(
        "Authorization",
        `Bearer ${data.access}`
      );

      return apiClient(originalRequest);
    } catch (refreshError) {
      processQueue(refreshError);

      clearTokens();

      window.location.replace("/login");

      return Promise.reject(refreshError);
    } finally {
      isRefreshing = false;
    }
  }
);

export default apiClient;