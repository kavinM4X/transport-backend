import Party from "../models/Party.js";
import AuditLog from "../models/AuditLog.js";

export async function listParties(req, res, next) {
  try {
    const { q, place, phone, from, to, reminder } = req.query;
    const filter = {};
    if (q) filter.partyName = { $regex: q, $options: "i" };
    if (place) filter.place = { $regex: place, $options: "i" };
    if (phone) filter.phone = { $regex: phone, $options: "i" };
    if (from || to) filter.batchFrom = { ...(from && { $gte: new Date(from) }), ...(to && { $lte: new Date(to) }) };
    if (reminder === "due") filter.reminder = { $lte: new Date() };
    const parties = await Party.find(filter).sort({ createdAt: -1 });
    res.json(parties);
  } catch (err) { next(err); }
}

export async function getParty(req, res, next) {
  try {
    const party = await Party.findById(req.params.id);
    if (!party) return res.status(404).json({ message: "Not found" });
    res.json(party);
  } catch (err) { next(err); }
}

export async function createParty(req, res, next) {
  try {
    const payload = req.body;
    if (req.user?.id) payload.createdBy = req.user.id;
    // Auto-assign serial number if not provided
    if (payload.serialNo == null) {
      const last = await Party.findOne({}, { serialNo: 1 }).sort({ serialNo: -1 });
      payload.serialNo = (last?.serialNo || 0) + 1;
    }
    const party = await Party.create(payload);
    await AuditLog.create({ entity: "Party", entityId: party._id, action: "create", changes: payload, user: req.user?.id });
    res.status(201).json(party);
  } catch (err) { next(err); }
}

export async function updateParty(req, res, next) {
  try {
    const before = await Party.findById(req.params.id);
    if (!before) return res.status(404).json({ message: "Not found" });
    const after = await Party.findByIdAndUpdate(req.params.id, req.body, { new: true });
    await AuditLog.create({ entity: "Party", entityId: after._id, action: "update", changes: { before, after }, user: req.user?.id });
    res.json(after);
  } catch (err) { next(err); }
}

export async function getPartyHistory(req, res, next) {
  try {
    const logs = await AuditLog.find({ entity: 'Party', entityId: req.params.id }).sort({ createdAt: -1 });
    res.json(logs);
  } catch (err) { next(err); }
}

export async function deleteParty(req, res, next) {
  try {
    const before = await Party.findByIdAndDelete(req.params.id);
    if (!before) return res.status(404).json({ message: "Not found" });
    await AuditLog.create({ entity: "Party", entityId: before._id, action: "delete", changes: { before }, user: req.user?.id });
    res.json({ success: true });
  } catch (err) { next(err); }
}
