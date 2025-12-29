import express from "express";
import {register,login} from '../controllers/userController.js';
import {authmiddleware} from '../middleware/authmiddleware.js';
const router =express.Router();

router.post('/register',register);
router.post('/login', login);

router.get("/me", authmiddleware, (req, res) => {
  res.json({ username: req.user.username });
});

router.post("/logout", (req, res) => {
  console.log(res);
  res.clearCookie("token", {
    httpOnly: true,
    sameSite: "lax",
    secure: false, // true in production
  });

  res.json({ message: "Logged out successfully" });
});
export default router;

