
module.exports = (req, res) => {
  res.status(200).json({
    success: true,
    service: "P2GI Backend",
    message: "Backend is running!"
  });
};
