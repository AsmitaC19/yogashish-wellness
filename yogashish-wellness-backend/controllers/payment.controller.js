import checkoutNodeJssdk from "@paypal/checkout-server-sdk";
import Membership from "../models/membership.model.js";
import UserMembership from "../models/userMembership.model.js";

const environment = new checkoutNodeJssdk.core.SandboxEnvironment(
  "AWLXbGYsCCu-Mmm9r3IHL46g3StrCu-7E8q37dHVGNehwnsRwLNciAguUr2a49z2_zU0gGKP0RlbVlwS",
  "EDfcwcwfNlmsnmOsHGUBRq-h33h35Y013kqkfp5wWn3tRHT7LlO4NOkcQLvFoQp3r98nVh7S76k6B_Vb",
);

const client = new checkoutNodeJssdk.core.PayPalHttpClient(environment);

export const createOrder = async (req, res) => {
  try {
    const { membershipId, amount } = req.body;

    const membership = await Membership.findById(membershipId);

    if (!membership) {
      return res.status(404).json({ message: "Plan not found" });
    }

    const request = new checkoutNodeJssdk.orders.OrdersCreateRequest();

    request.requestBody({
      intent: "CAPTURE",
      purchase_units: [
        {
          amount: {
            currency_code: "USD",
            value: amount.toString(),
          },
        },
      ],
    });

    const order = await client.execute(request);

    res.json({ id: order.result.id });
  } catch (error) {
    console.error("PAYPAL ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};

export const captureOrder = async (req, res) => {
  try {
    const { orderId, membershipId, userId, planName } = req.body;

    const request = new checkoutNodeJssdk.orders.OrdersCaptureRequest(orderId);
    request.requestBody({});

    const capture = await client.execute(request);

    if (capture.result.status === "COMPLETED") {
      const membership = await Membership.findById(membershipId);

      if (!membership) {
        return res.status(404).json({ message: "Membership not found" });
      }

      const paidAmount = Number(
        capture.result.purchase_units[0].payments.captures[0].amount.value,
      );

      const startDate = new Date();
      const endDate = new Date();

      if (membership.duration === "monthly") {
        endDate.setMonth(endDate.getMonth() + 1);
      } else if (membership.duration === "yearly") {
        endDate.setFullYear(endDate.getFullYear() + 1);
      } else {
        endDate.setMonth(endDate.getMonth() + 1);
      }

      const activeMembership = await UserMembership.findOne({
        userId,
        endDate: { $gt: new Date() },
      });

      if (activeMembership) {
        activeMembership.endDate = new Date();
        activeMembership.status = "expired";
        await activeMembership.save();
      }

      await UserMembership.create({
        userId,
        membershipId,
        planName,
        startDate,
        endDate,
        remainingClasses: membership.classes,
        amountPaid: paidAmount,
        paymentId: capture.result.id,
      });

      return res.json({
        success: true,
        message: "Membership activated",
      });
    }

    res.status(400).json({ message: "Payment not completed" });
  } catch (error) {
    console.error("CAPTURE ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};

export const getPayments = async (req, res) => {
  try {
    const payments = await UserMembership.find()
      .populate("userId", "name email")
      .populate("membershipId", "name price")
      .sort({ createdAt: -1 });

    const formatted = payments.map((p) => ({
      _id: p._id,
      userId: p.userId,
      package: p.planName || p.membershipId?.name,
      amount: p.amountPaid,
      createdAt: p.createdAt,
      method: "PayPal",
      status: "completed",
    }));

    res.json(formatted);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
