import { createContext, useState, useContext, ReactNode } from "react";

interface Subscription {
  _id: string;
  membershipId: { _id: string; name: string; price: number; duration: string };
  startDate: string;
  endDate: string;
  remainingClasses: number | "unlimited";
  status: "active" | "expired";
}

interface SubscriptionContextType {
  currentPlan: Subscription | null;
  setCurrentPlan: (plan: Subscription | null) => void;
}

const SubscriptionContext = createContext<SubscriptionContextType | undefined>(undefined);

export const SubscriptionProvider = ({ children }: { children: ReactNode }) => {
  const [currentPlan, setCurrentPlan] = useState<Subscription | null>(null);

  return (
    <SubscriptionContext.Provider value={{ currentPlan, setCurrentPlan }}>
      {children}
    </SubscriptionContext.Provider>
  );
};

export const useSubscription = () => {
  const context = useContext(SubscriptionContext);
  if (!context) throw new Error("useSubscription must be used within SubscriptionProvider");
  return context;
};