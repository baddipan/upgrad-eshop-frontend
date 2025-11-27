import { auth as authApi } from "./api";

class AuthService {
  setToken(token) {
    localStorage.setItem("token", token);
  }

  getToken() {
    return localStorage.getItem("token");
  }

  removeToken() {
    localStorage.removeItem("token");
  }

  setUser(user) {
    localStorage.setItem("user", JSON.stringify(user));
  }

  getUser() {
    const user = localStorage.getItem("user");
    return user ? JSON.parse(user) : null;
  }

  removeUser() {
    localStorage.removeItem("user");
  }

  async login(email, password) {
    try {
      const response = await authApi.login({ email, password });
      const { token, user } = response.data;
      this.setToken(token);
      this.setUser(user);
      return user;
    } catch (error) {
      throw error;
    }
  }

  async register(userData) {
    try {
      const response = await authApi.register(userData);
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  logout() {
    this.removeToken();
    this.removeUser();
  }

  isAuthenticated() {
    return !!this.getToken();
  }

  isAdmin() {
    const user = this.getUser();
    return user && user.roles && user.roles.includes("admin");
  }
}

export default new AuthService();
