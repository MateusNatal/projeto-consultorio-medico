import DoctorRepository from "../../repositories/DoctorRepository.js";
import db from "../database/setup.js";

const doctor = {
  name: "Ana",
  login: "ana",
  password: "hash",
  medicalSpecialty: "Cardiologia",
  medicalRegistration: "CRM-1234",
  email: "ana@clinica.com",
  phone: "11 91234-5678",
};

beforeAll(async () => {
  await db.setUp();
});

afterEach(async () => {
  await db.dropCollections();
});

afterAll(async () => {
  await db.dropDatabase();
});

describe("Doctor Repository Test", () => {
  it("Should create Doctor sucessfully when correct values are inserted", async () => {
    const saved = await DoctorRepository.saveDoctor(doctor);

    expect(saved.name).toBe(doctor.name);
    expect(saved.login).toBe(doctor.login);
    expect(saved.email).toBe(doctor.email);
    expect(saved.phone).toBe(doctor.phone);
  });

  it("Should find Doctor by login", async () => {
    await DoctorRepository.saveDoctor(doctor);

    const found = await DoctorRepository.getDoctorByLogin("ana");

    expect(found.medicalRegistration).toBe(doctor.medicalRegistration);
  });

  it("Should validate email format", async () => {
    await expect(
      DoctorRepository.saveDoctor({ ...doctor, email: "ana-sem-arroba" })
    ).rejects.toThrow(
      new Error(
        "ValidationError: email: ana-sem-arroba This is not a valid email address. Please use the format example@domain.com"
      )
    );
  });

  it("Should validate phone format", async () => {
    await expect(
      DoctorRepository.saveDoctor({ ...doctor, phone: "11912345678" })
    ).rejects.toThrow(
      new Error(
        "ValidationError: phone: 11912345678 This is not a valid phone value. Please use the following format 99 91234-4567"
      )
    );
  });
});
