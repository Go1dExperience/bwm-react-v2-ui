import { useEffect, useMemo, useState } from "react";

import { axiosInstance } from "@/lib/axios";
import { AuthService } from "@/features/auth/services/auth";

import type { AuthContextValue, User } from "@/types/auth";
import type {
  AxiosError,
  AxiosRequestConfig,
} from "node_modules/axios/index.d.cts";
export const useInterceptors = () => {
  const [user, setUser] = useState<User | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const authService = useMemo(
    () => new AuthService(setAccessToken, setUser),
    [setAccessToken, setUser]
  );
  useEffect(() => {
    const requestInterceptor = axiosInstance.interceptors.request.use(
      (config) => {
        if (accessToken && config.headers) {
          config.headers.Authorization = `Bearer ${accessToken}`;
        }
        return config;
      }
    );
    const responseInterceptor = axiosInstance.interceptors.response.use(
      (res) => res,
      async (error: AxiosError) => {
        const originalRequest = error.config as AxiosRequestConfig & {
          _retry?: boolean;
        };
        // Not specifically a token expired error
        if (
          !error.response ||
          error.response.status !== 401 ||
          originalRequest._retry
        ) {
          return Promise.reject(error);
        }
        // Retry by refreshing the token
        originalRequest._retry = true;
        try {
          const newAccess = await authService.performRefresh();
          if (!newAccess) throw new Error("Refresh failed");
          originalRequest.headers = originalRequest.headers || {};
          originalRequest.headers.Authorization = `Bearer ${newAccess}`;
          return axiosInstance(originalRequest);
        } catch (err) {
          // await authService.handleLogout();
          return Promise.reject(err);
        }
      }
    );
    return () => {
      axiosInstance.interceptors.request.eject(requestInterceptor);
      axiosInstance.interceptors.response.eject(responseInterceptor);
    };
  }, [axiosInstance, accessToken]);

  useEffect(() => {
    let mounted = true;
    (async () => {
      setLoading(true);
      try {
        const newAccess = await authService.performRefresh();
        if (mounted && newAccess) {
          setAccessToken(newAccess);
        }
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);
  const contextValue: AuthContextValue = {
    user,
    accessToken,
    loading,
    login: authService.login,
    logout: authService.handleLogout,
  };

  return { contextValue };
};
