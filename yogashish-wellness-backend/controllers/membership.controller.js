import Membership from "../models/membership.model.js";

export const getAllMemberships = async (req, res) => {
  try {
    const memberships = await Membership.find();
    res.json(memberships);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const createMembership = async (req, res) => {
  try {
    const membership = new Membership(req.body);
    await membership.save();
    res.status(201).json(membership);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const updateMembership = async (req, res) => {
  try {
    const { id } = req.params;
    const updated = await Membership.findByIdAndUpdate(id, req.body, {
      new: true,
    });
    if (!updated)
      return res.status(404).json({ error: "Membership not found" });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: "Failed to update membership" });
  }
};

export const deleteMembership = async (req, res) => {
  try {
    await Membership.findByIdAndDelete(req.params.id);
    res.json({ message: "Membership deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
