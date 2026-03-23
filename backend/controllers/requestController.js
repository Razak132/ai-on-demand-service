const ServiceRequest = require("../models/ServiceRequest");

/* CREATE REQUEST */
exports.createRequest = async (req, res) => {
  try {
    const { service, description, user, location } = req.body;

    const request = new ServiceRequest({
      service,
      description,
      user,
      location,
      status: "pending",
      expiresAt: new Date(Date.now() + 1 * 60 * 1000), // 3 hours
    });

    await request.save();

    res.json({
      message: "Service request created",
      request,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* GET ALL REQUESTS + AUTO TIMEOUT */
exports.getRequests = async (req, res) => {
  try {
    const requests = await ServiceRequest.find();

    const updated = await Promise.all(
      requests.map(async (r) => {
        if (
          r.status === "pending" &&
          r.expiresAt &&
          new Date() > r.expiresAt
        ) {
          r.status = "timeout";
          await r.save();
        }
        return r;
      })
    );

    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* ACCEPT REQUEST */
exports.acceptRequest = async (req, res) => {
  try {
    const request = await ServiceRequest.findByIdAndUpdate(
      req.params.id,
      {
        status: "accepted",
        mechanic: req.body.mechanic,
      },
      { new: true }
    );

    res.json(request);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* USER REQUESTS */
exports.getUserRequests = async (req, res) => {
  try {
    const user = req.params.user;

    const requests = await ServiceRequest.find({ user }).sort({
      createdAt: -1,
    });

    res.json(requests);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE MECHANIC LIVE LOCATION
exports.updateMechanicLocation = async (req, res) => {
  try {
    const { lat, lng } = req.body;

    const request = await ServiceRequest.findByIdAndUpdate(
      req.params.id,
      {
        mechanicLocation: { lat, lng },
      },
      { new: true }
    );

    res.json(request);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};