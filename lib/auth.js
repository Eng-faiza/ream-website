export class AuthService {
  static async login(email, password) {
    // Simple environment-based authentication for admin
    const adminEmail = process.env.NEXT_PUBLIC_ADMIN_EMAIL || "admin@ream.org"
    const adminPassword = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || "admin123"

    if (email === adminEmail && password === adminPassword) {
      const user = {
        id: "1",
        email: adminEmail,
        name: "REAM Admin",
        role: "admin",
      }
      return user
    }
    return null
  }

  static saveSession(user) {
    if (typeof window !== "undefined") {
      localStorage.setItem("ream_user", JSON.stringify(user))
    }
  }

  static getStoredUser() {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("ream_user")
      return stored ? JSON.parse(stored) : null
    }
    return null
  }

  static logout() {
    if (typeof window !== "undefined") {
      localStorage.removeItem("ream_user")
    }
  }
}
