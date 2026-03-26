import { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { Membership } from "@/types/Admin";
import { MembershipService } from "@/services/membership.service";
import { UserMembershipService } from "@/services/userMembership.service";
import { useSubscription } from "@/contexts/SubscriptionContext";
import { PayPalScriptProvider, PayPalButtons } from "@paypal/react-paypal-js";
import { Spinner } from "@/components/ui/spinner";

const YogaPlan = () => {
  const { currentPlan, setCurrentPlan } = useSubscription();
  const [memberships, setMemberships] = useState<Membership[]>([]);
  const [planExpired, setPlanExpired] = useState(false);
  const [pageLoading, setPageLoading] = useState(true);
  const [processingId, setProcessingId] = useState<string | null>(null);
  const [selectedPlan, setSelectedPlan] = useState<Membership | null>(null);
  const [upgradeMembership, setUpgradeMembership] = useState<Membership | null>(
    null,
  );

  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const USER_ID = user?.id;

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [membershipRes, subscriptionRes] = await Promise.all([
        MembershipService.getAll(),
        USER_ID
          ? UserMembershipService.getMySubscription(USER_ID)
          : Promise.resolve(null),
      ]);

      setMemberships(membershipRes || []);

      if (subscriptionRes) {
        setCurrentPlan(subscriptionRes);
        const expired =
          new Date(subscriptionRes.endDate).getTime() < Date.now();
        setPlanExpired(expired);
      } else {
        setCurrentPlan(null);
        setPlanExpired(false);
      }
    } catch (err) {
      toast.error("Failed to load plans");
    } finally {
      setPageLoading(false);
    }
  };

  if (pageLoading) {
    return (
      <div className="flex justify-center items-center py-20">
        <Spinner size={32} />
      </div>
    );
  }

  const hasActivePlan = currentPlan && !planExpired;

  const getRemainingValue = () => {
    if (!currentPlan || planExpired) return 0;

    const now = Date.now();
    const start = new Date(currentPlan.startDate).getTime();
    const end = new Date(currentPlan.endDate).getTime();

    const totalDays = (end - start) / (1000 * 60 * 60 * 24);
    const usedDays = (now - start) / (1000 * 60 * 60 * 24);

    const remainingValue =
      ((totalDays - usedDays) / totalDays) * currentPlan.membershipId.price;

    return remainingValue > 0 ? remainingValue : 0;
  };

  const remainingValue = getRemainingValue();

  const handlePaymentSuccess = () => {
    toast.success("Payment Successful!");
    setSelectedPlan(null);
    setUpgradeMembership(null);
    setProcessingId(null);
    loadData();
  };

  return (
    <PayPalScriptProvider
      options={{
        clientId: import.meta.env.VITE_PAYPAL_CLIENT_ID || "",
        currency: "USD",
      }}
    >
      <div className="space-y-8">
        <div>
          <h2 className="text-3xl font-bold">Yoga Membership Plans</h2>
          <p className="text-muted-foreground">
            Choose the plan that fits your practice
          </p>
        </div>

        {/* ACTIVE / EXPIRED PLAN CARD */}
        {currentPlan && (
          <Card
            className={
              planExpired
                ? "border-red-500 bg-red-50"
                : "border-green-500 bg-green-50"
            }
          >
            <CardHeader>
              <CardTitle>
                {planExpired ? "Your plan has expired" : "Your Active Plan"}
              </CardTitle>
              <CardDescription>{currentPlan.membershipId.name}</CardDescription>
            </CardHeader>

            <CardContent className="space-y-2">
              <p>
                Valid Till:{" "}
                <span className="font-medium">
                  {new Date(currentPlan.endDate).toLocaleDateString()}
                </span>
              </p>

              <Badge className={planExpired ? "bg-red-600" : "bg-green-600"}>
                {planExpired ? "Expired" : "Active"}
              </Badge>
            </CardContent>
          </Card>
        )}

        {/* MEMBERSHIP CARDS */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 items-start auto-rows-max">
          {memberships.map((membership) => {
            const isCurrent = currentPlan?.membershipId?._id === membership._id;

            const isLowerPlan =
              hasActivePlan &&
              membership.price < (currentPlan?.membershipId.price || 0);

            const higherPlans = memberships.filter(
              (m) => m.price > (currentPlan?.membershipId.price || 0),
            );

            const showUpgradeButton =
              hasActivePlan && isCurrent && higherPlans.length > 0;

            const isSelectedUpgrade = upgradeMembership?._id === membership._id;
            const isSelectedPlan = selectedPlan?._id === membership._id;

            const priceToCharge =
              isSelectedUpgrade && remainingValue
                ? membership.price - remainingValue
                : membership.price;

            return (
              <Card
                key={membership._id}
                className="max-w-xs w-full flex flex-col"
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle>{membership.name}</CardTitle>
                      <CardDescription className="mt-2">
                        ${priceToCharge.toFixed(2)} / {membership.duration}
                      </CardDescription>
                    </div>

                    {isCurrent && hasActivePlan && <Badge>Current</Badge>}
                  </div>
                </CardHeader>

                <CardContent className="space-y-4 flex-1">
                  <p className="text-sm text-muted-foreground">
                    {membership.description}
                  </p>

                  {/* UPGRADE BUTTON */}
                  {showUpgradeButton && (
                    <div className="space-y-2">
                      {higherPlans.map((upgradePlan) => (
                        <Button
                          key={upgradePlan._id}
                          onClick={() => setUpgradeMembership(upgradePlan)}
                          className="w-full"
                          disabled={processingId === upgradePlan._id}
                        >
                          {processingId === upgradePlan._id && (
                            <Spinner size={16} />
                          )}
                          {processingId === upgradePlan._id
                            ? "Processing..."
                            : `Upgrade to ${upgradePlan.name}`}
                        </Button>
                      ))}
                    </div>
                  )}

                  {/* PAYPAL FOR UPGRADE */}
                  {isSelectedUpgrade && (
                    <PayPalButtons
                      style={{ layout: "vertical" }}
                      createOrder={() => {
                        setProcessingId(membership._id);
                        return fetch(
                          "http://localhost:5000/api/payment/create-order",
                          {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({
                              membershipId: membership._id,
                              amount: priceToCharge.toFixed(2),
                              planName: membership.name,
                            }),
                          },
                        )
                          .then((res) => res.json())
                          .then((data) => data.id);
                      }}
                      onApprove={async (data) => {
                        try {
                          await fetch(
                            "http://localhost:5000/api/payment/capture-order",
                            {
                              method: "POST",
                              headers: { "Content-Type": "application/json" },
                              body: JSON.stringify({
                                orderId: data.orderID,
                                membershipId: membership._id,
                                userId: USER_ID,
                                amount: membership.price,
                                planName: membership.name,
                              }),
                            },
                          );
                          handlePaymentSuccess();
                        } catch (error) {
                          toast.error("Payment capture failed");
                        } finally {
                          setProcessingId(null);
                        }
                      }}
                    />
                  )}

                  {/* SELECT PLAN (WHEN NO ACTIVE PLAN) */}
                  {!hasActivePlan && !isSelectedPlan && (
                    <Button
                      className="w-full"
                      onClick={() => setSelectedPlan(membership)}
                    >
                      Select Plan
                    </Button>
                  )}

                  {/* PAYPAL BUTTON FOR NEW PLAN */}
                  {!hasActivePlan && isSelectedPlan && (
                    <PayPalButtons
                      style={{ layout: "vertical" }}
                      createOrder={() => {
                        setProcessingId(membership._id);
                        return fetch(
                          "http://localhost:5000/api/payment/create-order",
                          {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({
                              membershipId: membership._id,
                              amount: membership.price,
                              planName: membership.name,
                            }),
                          },
                        )
                          .then((res) => res.json())
                          .then((data) => data.id);
                      }}
                      onApprove={(data) =>
                        fetch(
                          "http://localhost:5000/api/payment/capture-order",
                          {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({
                              orderId: data.orderID,
                              membershipId: membership._id,
                              userId: USER_ID,
                              amount: membership.price,
                              planName: membership.name,
                            }),
                          },
                        )
                          .then((res) => res.json())
                          .then(handlePaymentSuccess)
                          .finally(() => setProcessingId(null))
                      }
                    />
                  )}

                  {hasActivePlan && (isCurrent || isLowerPlan) && (
                    <Button disabled className="w-full">
                      Active Plan
                    </Button>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </PayPalScriptProvider>
  );
};

export default YogaPlan;
