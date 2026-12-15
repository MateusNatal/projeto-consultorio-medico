"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import Icon from "../../../components/Icon";
import PageHeader from "../../../components/PageHeader";
import { toDateTimeLocal } from "../../../lib/format";

export default function AppointmentEdit(params: any) {
  const router = useRouter();

  const [date, setDate] = useState<string>("");
  const [doctorId, setDoctorId] = useState<string>();
  const [pacientId, setPacientId] = useState<string>("");
  const [appointment, setAppointment] = useState({ date, doctorId, pacientId });
  const [doctors, setDoctors] = useState(new Array());
  const [pacients, setPacients] = useState(new Array());
  const [error, setError] = useState<string | null>(null);

  const id = params.params.id;

  useEffect(() => {
    fetch("http://127.0.0.1:3001/getAppointment/" + id, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: sessionStorage.getItem("token") || "",
      },
    })
      .then((response) => response.json())
      .then((data) => {
        setAppointment(data);
      });
  }, [id]);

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

  const edit = async (e: any) => {
    e.preventDefault();
    setError(null);

    //Caso a variavel esteja vazia, vamos usar o valor que foi carregado pela página, caso ela esteja preenchida, vamos colocar o novo valor
    const formData = {
      date: date || appointment.date,
      doctorId: doctorId || appointment.doctorId,
      pacientId: pacientId || appointment.pacientId,
    };

    const add = await fetch("http://127.0.0.1:3001/appointments/" + id, {
      method: "PUT",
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
  };

  return (
    <>
      <PageHeader
        eyebrow="Agenda"
        title="Editar consulta"
        subtitle="Altere a data, o médico ou o paciente do atendimento."
        back={{ href: "/appointment/list", label: "Voltar às consultas" }}
      />

      {/* key: recria o formulário quando os dados chegam, para os campos aparecerem preenchidos */}
      <form
        key={String((appointment as { _id?: string })._id ?? "carregando")}
        className="form-card form-card--narrow glass"
        onSubmit={edit}
      >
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
              defaultValue={toDateTimeLocal(appointment.date)}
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
              onChange={(e: any) => setDoctorId(e.target.value)}
            >
              {doctors.map((doctor, i) => (
                <option
                  key={i}
                  selected={appointment.doctorId === doctor._id ? true : false}
                  value={doctor._id}
                >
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
              onChange={(e: any) => setPacientId(e.target.value)}
            >
              {pacients.map((pacient, i) => (
                <option
                  key={i}
                  selected={appointment.pacientId === pacient._id ? true : false}
                  value={pacient._id}
                >
                  {pacient.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-actions">
          <Link href="/appointment/list" className="btn btn-ghost">
            Cancelar
          </Link>
          <button className="btn btn-action">
            <Icon name="check" size={18} />
            Salvar alterações
          </button>
        </div>
        {error && <div className="alert alert-error">{error}</div>}
      </form>
    </>
  );
}
