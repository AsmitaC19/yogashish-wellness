import { Membership, User } from "../types/Admin";

const BASE = "http://localhost:5000/api/admin";

export class AdminService {
  static async getUsers() {
    const res = await fetch(`${BASE}/users`);
    return res.json();
  }

  static updateUserRole(id: string, role: string) {
    return fetch(`${BASE}/users/${id}/role`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ role }),
    });
  }

  static async getInstructorRequests() {
    const res = await fetch(`${BASE}/instructor-requests`);
    return res.json();
  }

  static handleInstructorRequest(id: string, action: "approve" | "reject") {
    return fetch(`${BASE}/instructor-requests/${id}/${action}`, {
      method: "POST",
    });
  }

  static createMembership(data: Membership) {
    return fetch(`${BASE}/memberships`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
  }

  static async getMemberships() {
    const res = await fetch(`${BASE}/memberships`);
    return res.json();
  }

  static async getPayments() {
    const res = await fetch(`${BASE}/payments`);
    return res.json();
  }

  static generateReport(type: string) {
    return fetch(`${BASE}/reports`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type }),
    }).then((res) => res.json());
  }

  static async getReports() {
    const res = await fetch(`${BASE}/reports`);
    return res.json();
  }

  static async deleteUser(id: string) {
    const res = await fetch(`${BASE}/users/${id}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!res.ok) {
      throw new Error("Failed to delete user");
    }

    return res.json();
  }
}
