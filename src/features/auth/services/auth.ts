import axios from "axios";
import React from "react";

import { axiosInstance } from "@/lib/axios";

import type { AxiosInstance } from "axios";
import type { LoginRequest } from "@/features/auth/types";
import type { User } from "@/types/auth";

type StateSetter<T> = React.Dispatch<React.SetStateAction<T | null>>;

export class AuthService {
  refreshPromise: Promise<string | null> | null = null;
  axiosInstance: AxiosInstance;
  setAccessToken: StateSetter<string>;
  setUser: StateSetter<User>;
  constructor(setAccessToken: StateSetter<string>, setUser: StateSetter<User>) {
    this.axiosInstance = axiosInstance;
    this.setAccessToken = setAccessToken;
    this.setUser = setUser;
  }
  public async performRefresh(): Promise<string | null> {
    try {
      const res = await axiosInstance.post("/auth/refresh");
      const newAccessToken = res.data.data.accessToken ?? null;
      const user = res.data.data.user ?? null;
      if (!newAccessToken) return null;
      this.setAccessToken(newAccessToken);
      this.setUser(user);
      return newAccessToken;
    } catch (error) {
      return null;
    }
  }
  public login = async (data: LoginRequest) => {
    try {
      const res = await this.axiosInstance.post("/auth/signin", data);
      const { accessToken: newAccess, user: u } = res.data.data;
      this.setAccessToken(newAccess ?? null);
      this.setUser(u ?? null);
    } catch (err) {
      if (axios.isAxiosError(err) && err.response) {
        throw new Error(
          (err.response.data &&
            (err.response.data.message || JSON.stringify(err.response.data))) ||
            "Login failed"
        );
      }
      throw err;
    }
  };
  public handleLogout = async () => {
    try {
      await this.axiosInstance.post("/auth/logout");
    } catch (error) {
      throw new Error("Cannot sign user out. Please try again later.");
    } finally {
      this.setAccessToken(null);
      this.setUser(null);
    }
  };
}
