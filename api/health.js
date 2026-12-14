// GET /api/health — cek server Farvis Agent hidup.
module.exports = (req, res) => {
  res.setHeader('Content-Type', 'application/json');
  res.status(200).json({ ok: true, service: 'farvis-agent', time: new Date().toISOString() });
};
