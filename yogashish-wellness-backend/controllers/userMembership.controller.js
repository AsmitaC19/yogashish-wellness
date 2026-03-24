import UserMembership from "../models/userMembership.model.js";
import Membership from "../models/membership.model.js";

export const getMySubscription = async (req, res) => {
  try {
    const { userId } = req.query;

    if (!userId) {
      return res.status(400).json({ message: "userId is required" });
    }

    const now = new Date();
    let subscription = await UserMembership.findOne({
      userId,
      status: "active",
    }).populate("membershipId");

    if (subscription && new Date(subscription.endDate) < now) {
      subscription.status = "expired";
      await subscription.save();
      subscription = null;
    }

    if (!subscription) {
      subscription = await UserMembership.findOne({ userId })
        .sort({ createdAt: -1 })
        .populate("membershipId");
    }

    if (!subscription) {
      return res.status(404).json({ message: "No subscription found" });
    }

    res.json(subscription);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

export const subscribeMembership = async (req, res) => {
  try {
    const { membershipId, userId } = req.body;

    if (!membershipId || !userId) {
      return res
        .status(400)
        .json({ message: "membershipId and userId are required" });
    }

    const membership = await Membership.findById(membershipId);
    if (!membership)
      return res.status(404).json({ message: "Membership not found" });

    const now = new Date();

    await UserMembership.updateMany(
      { userId, status: "active", endDate: { $lt: now } },
      { $set: { status: "expired" } },
    );

    const existing = await UserMembership.findOne({
      userId,
      status: "active",
    }).populate("membershipId");

    if (existing) {
      existing.status =
        membership.price > existing.membershipId.price ? "upgraded" : "expired";
      await existing.save();
    }

    const endDate = new Date();
    if (membership.duration === "monthly")
      endDate.setMonth(endDate.getMonth() + 1);
    else endDate.setFullYear(endDate.getFullYear() + 1);

    const newSubscription = await UserMembership.create({
      userId,
      membershipId,
      startDate: now,
      endDate,
      remainingClasses:
        membership.classes === "unlimited" ? "unlimited" : membership.classes,
      status: "active",
    });

    membership.subscribers += 1;
    await membership.save();

    res.status(201).json(newSubscription);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};
