"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useState, useEffect } from "react";
import Icon from "../../components/Icon";
import PageHeader from "../../components/PageHeader";

export default function AppointmentCreate() {
  const router = useRouter();

  const [date, setDate] = useState<string>("");
  const [doctorId, setDoctorId] = useState<string>("");
  const [pacientId, setPacientId] = useState<string>("");
  const [doctors, setDoctors] = useState(new Array());
  const [pacients, setPacients] = useState(new Array());

  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("http://127.0.0.1:3001/doctors", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: sessionStorage.getItem("token") || "",
      },
    })
      .then((response) => response.json())
      .then((data) => {
        setDoctors(data);
      });
  }, []);

  useEffect(() => {
    fetch("http://127.0.0.1:3001/pacients", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: sessionStorage.getItem("token") || "",
      },
    })
      .then((response) => response.json())
      .then((data) => {
        setPacients(data);
      });
  }, []);

  const addAppointment = async (e: any) => {
    e.preventDefault();
    setError(null);

    if (date != "" && doctorId != "" && pacientId != "") {
      const formData = {
        date: date,
        doctorId: doctorId,
        pacientId: pacientId,
      };

      const add = await fetch("http://127.0.0.1:3001/postAppointment", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: sessionStorage.getItem("token") || "",
        },
        body: JSON.stringify(formData),
      });

      const content = await add.json();

      if (content.date) {
        router.push("/home");
      } else {
        setError(content.error);
      }
    }
  };

  return (
    <>
      <PageHeader
        eyebrow="Agenda"
        title="Nova consulta"
        subtitle="Escolha a data, o médico e o paciente do atendimento."
        back={{ href: "/home", label: "Voltar ao início" }}
      />

      <form className="form-card form-card--narrow glass" onSubmit={addAppointment}>
        <div className="form-section-title">
          <span className="badge-icon badge-icon--green">
            <Icon name="calendar" size={20} />
          </span>
          Dados da consulta
        </div>

        <div className="form-grid">
          <div className="field field--full">
            <label htmlFor="appointment-date">Data e horário</label>
            <input
              id="appointment-date"
              type="datetime-local"
              name="date"
              className="input"
              onChange={(e: any) => setDate(e.target.value)}
            />
          </div>
          <div className="field field--full">
            <label htmlFor="doctorId">Médico</label>
            <select
              id="doctorId"
              className="input"
              defaultValue=""
              onChange={(e: any) => setDoctorId(e.target.value)}
            >
              <option value="" disabled>
                Selecione o médico
              </option>
              {doctors.map((doctor, i) => (
                <option key={i} value={doctor._id}>
                  {doctor.name}
                </option>
              ))}
            </select>
          </div>
          <div className="field field--full">
            <label htmlFor="pacientId">Paciente</label>
            <select
              id="pacientId"
              className="input"
              defaultValue=""
              onChange={(e: any) => setPacientId(e.target.value)}
            >
              <option value="" disabled>
                Selecione o paciente
              </option>
              {pacients.map((pacient, i) => (
                <option key={i} value={pacient._id}>
                  {pacient.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-actions">
          <Link href="/home" className="btn btn-ghost">
            Cancelar
          </Link>
          <button className="btn btn-action">
            <Icon name="check" size={18} />
            Marcar consulta
          </button>
        </div>
        {error && <div className="alert alert-error">{error}</div>}
      </form>
    </>
  );
}
