export const adminDashboard = (req, res) => {
  res.json({
    message: 'Admin route access granted',
    user: req.user,
  })
}
