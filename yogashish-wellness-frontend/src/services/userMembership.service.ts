const BASE_URL = "http://localhost:5000/api";

export const UserMembershipService = {
  getMySubscription: async (userId: string) => {
    const res = await fetch(
      `${BASE_URL}/user-memberships/me?userId=${userId}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      },
    );

    if (res.status === 404) {
      return null;
    }

    if (!res.ok) {
      throw new Error("Failed to fetch subscription");
    }

    return await res.json();
  },

  subscribe: async (membershipId: string, userId: string) => {
    const res = await fetch(`${BASE_URL}/user-memberships/subscribe`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ membershipId, userId }),
    });

    if (!res.ok) {
      const errorData = await res.json();
      throw new Error(errorData.message || "Subscription failed");
    }

    return await res.json();
  },
};
