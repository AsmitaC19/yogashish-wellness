const BASE_URL = "http://localhost:5000/api"; // change if needed

export const UserMembershipService = {
  getMySubscription: async () => {
    const res = await fetch(`${BASE_URL}/user-memberships/me`, {
      method: "GET",
      credentials: "include", // remove if using JWT
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (res.status === 404) {
      return null; // No active subscription
    }

    if (!res.ok) {
      const errorData = await res.json();
      throw new Error(errorData.message || "Failed to fetch subscription");
    }

    return res.json();
  },

  subscribe: async (membershipId: string) => {
    const res = await fetch(`${BASE_URL}/user-memberships/subscribe`, {
      method: "POST",
      credentials: "include", // remove if using JWT
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ membershipId }),
    });

    if (!res.ok) {
      const errorData = await res.json();
      throw new Error(errorData.message || "Subscription failed");
    }

    return res.json();
  },
};