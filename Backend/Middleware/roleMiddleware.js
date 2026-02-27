exports.isRider = (req, res, next) => {
  if (req.user.role !== "rider") {
    return res.status(403).json({ error: "Rider access only" });
  }
  next();
};

exports.isDriver = (req, res, next) => {
  if (req.user.role !== "driver") {
    return res.status(403).json({ error: "Driver access only" });
  }
  next();
};