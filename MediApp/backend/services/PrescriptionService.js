import PrescriptionRepository from "../repositories/PrescriptionRepository.js";
import AppointmentService from "./AppointmentService.js";
import DoctorService from "./DoctorService.js";
import PacientService from "./PacientService.js";
import PDFDocument from "pdfkit";
import fs from "fs";
import path from "path";
import { PRESCRIPTIONS_DIR } from "../config/paths.js";

const getAllPrescriptions = async () => {
  return await PrescriptionRepository.getAllPrescriptions();
};

const getPrescription = async (id) => {
  return await PrescriptionRepository.getPrescription(id);
};

const savePrescription = async ({
  date,
  appointmentId,
  medicine,
  dosage,
  instructions,
}) => {
  return await PrescriptionRepository.savePrescription({
    date,
    appointmentId,
    medicine,
    dosage,
    instructions,
  });
};

const updatePrescription = async (
  id,
  { date, appointmentId, medicine, dosage, instructions, file }
) => {
  return await PrescriptionRepository.updatePrescription(id, {
    date,
    appointmentId,
    medicine,
    dosage,
    instructions,
    file,
  });
};

const deletePrescription = async (id) => {
  return await PrescriptionRepository.deletePrescription(id);
};

const generatePrescriptionFile = async (prescription) => {
  const appointment = await AppointmentService.getAppointment(
    prescription.appointmentId
  );
  const pacient = await PacientService.getPacient(appointment.pacientId);
  const doctor = await DoctorService.getDoctor(appointment.doctorId);

  const id = prescription._id;
  const fileName = `${id}.pdf`;
  const document = new PDFDocument({ font: "Courier" });
  const stream = fs.createWriteStream(path.join(PRESCRIPTIONS_DIR, fileName));
  const finished = new Promise((resolve, reject) => {
    stream.on("finish", resolve);
    stream.on("error", reject);
  });

  document.pipe(stream);
  document.fontSize(16).text(`Pacient name: ${pacient.name}`);
  document.fontSize(16).text(`Doctor name: ${doctor.name}`);
  document.fontSize(12).text(`Medicine: ${prescription.medicine}`);
  document.fontSize(12).text(`Dose: ${prescription.dosage}`);
  document.fontSize(12).text(`Instructions: ${prescription.instructions ?? ""}`);
  document.end();
  await finished;

  return await PrescriptionRepository.updatePrescription(id, { file: fileName });
};

const prescriptionService = {
  getAllPrescriptions,
  getPrescription,
  savePrescription,
  updatePrescription,
  deletePrescription,
  generatePrescriptionFile,
};

export default prescriptionService;
