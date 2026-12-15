import express from "express";
import appointmentController from "./AppointmentController.js";
import doctorController, { createDoctor } from "./DoctorController.js";
import Doctor from "../models/Doctor.js";
import pacientController from "./PacientController.js";
import prescriptionController from "./PrescriptionController.js";
import doctorService from "../services/DoctorService.js";
import bcrypt from "bcrypt";
import verifyToken from "../middleware/authMiddleware.js";
import jwt from "jsonwebtoken";

let router = express.Router();

router.get("/", function (req, res) {
  console.log("hi!");
  res.status(200).json({ message: "hi!" });
});

//Login
router.post("/login", async (req, res) => {
  try {
    const { login, password } = req.body;
    const doctor = await doctorService.getDoctorByLogin(login);
    if (!doctor) {
      return res.status(401).json({ error: "Authentication failed!" });
    }
    const passwordMatch = await bcrypt.compare(password, doctor.password);
    if (!passwordMatch) {
      return res.status(401).json({ error: "Authentication failed!" });
    }
    const token = jwt.sign({ doctorId: doctor._id }, "you-secret-key", {
      expiresIn: "1h",
    });
    res.status(200).json({ token });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Login failed." });
  }
});

// Cadastro do primeiro médico: sem nenhum médico no banco ninguém consegue logar,
// então essa rota fica aberta apenas enquanto a coleção estiver vazia.
router.post("/postDoctor", async (req, res, next) => {
  try {
    const doctorCount = await Doctor.countDocuments();
    if (doctorCount === 0) {
      return createDoctor(req, res);
    }
    next();
  } catch (error) {
    next(error);
  }
});

router.use("/", verifyToken, appointmentController);
router.use("/", verifyToken, doctorController);
router.use("/", verifyToken, pacientController);
router.use("/", verifyToken, prescriptionController);

export default router;
