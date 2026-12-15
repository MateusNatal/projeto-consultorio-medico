"use client";
import React, { useEffect, useState } from "react"; // HOOK = gancho
import Link from "next/link";
import Icon from "../../components/Icon";
import PageHeader from "../../components/PageHeader";
import { formatDay, formatTime, initials } from "../../lib/format";

export default function AppointmentList() {
  const [appointments, setAppointments] = useState(new Array());
  const [error, setError] = useState<string | null>(null);
  const [doctors, setDoctors] = useState(new Array());
  const [pacients, setPacients] = useState(new Array());

  useEffect(() => {
    fetch("http://127.0.0.1:3001/appointments", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: sessionStorage.getItem("token") || "",
      },
    })
      .then((response) => response.json())
      .then((data) => {
        setAppointments(data);
      });
  }, []);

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

  const deleteAppointment = async (id: any) => {
    const add = await fetch(`http://127.0.0.1:3001/appointments/${id}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: sessionStorage.getItem("token") || "",
      },
    });
    const content = await add.json();

    if (add.ok && content?._id) {
      window.location.reload();
    } else {
      setError(content?.error || "Erro ao excluir a consulta.");
    }
  };

  const findDoctorName = (id: any) => {
    let name;

    doctors.map((doctor) => {
      if (doctor._id == id) {
        name = doctor.name;
      }
    });

    return name;
  };

  const findPacientName = (id: any) => {
    let name;

    pacients.map((pacient) => {
      if (pacient._id == id) {
        name = pacient.name;
      }
    });

    return name;
  };

  return (
    <>
      <PageHeader
        eyebrow="Agenda"
        title="Consultas"
        subtitle="Atendimentos marcados, com o médico e o paciente de cada um."
        back={{ href: "/home", label: "Voltar ao início" }}
        actions={
          <Link href="/appointment/create" className="btn btn-primary">
            <Icon name="plus" size={18} />
            Nova consulta
          </Link>
        }
      />

      <div className="table-card glass">
        <div className="table-scroll">
          <table className="data-table">
            <thead>
              <tr>
                <th>Data</th>
                <th>Médico</th>
                <th>Paciente</th>
                <th className="col-actions">Ações</th>
              </tr>
            </thead>

            <tbody className="appointments" id="appointments">
              {!!appointments &&
                appointments.map((appointment: any) => (
                  <tr key={appointment._id}>
                    <td>
                      <div className="person">
                        <span className="badge-icon" style={{ width: 38, height: 38, borderRadius: 12 }}>
                          <Icon name="clock" size={17} />
                        </span>
                        <span className="date-chip">
                          <strong>{formatTime(appointment.date)}</strong>
                          <span>{formatDay(appointment.date)}</span>
                        </span>
                      </div>
                    </td>
                    <td>
                      <div className="person">
                        <span className="avatar">{initials(findDoctorName(appointment.doctorId))}</span>
                        <span className="cell-strong">{findDoctorName(appointment.doctorId)}</span>
                      </div>
                    </td>
                    <td>
                      <div className="person">
                        <span className="avatar avatar--green">{initials(findPacientName(appointment.pacientId))}</span>
                        <span>{findPacientName(appointment.pacientId)}</span>
                      </div>
                    </td>
                    <td className="col-actions">
                      <div className="row-actions">
                        <Link
                          href={`/prescription/${appointment._id}/create`}
                          className="btn btn-sm btn-soft-green"
                        >
                          <Icon name="pill" size={15} />
                          Nova receita
                        </Link>
                        <Link href="/prescription/upload" className="btn btn-sm btn-soft-teal">
                          <Icon name="upload" size={15} />
                          Enviar receita
                        </Link>
                        <Link
                          href={`/appointment/edit/${appointment._id}`}
                          className="btn btn-sm btn-soft-navy btn-icon"
                          title="Editar consulta"
                          aria-label="Editar consulta"
                        >
                          <Icon name="edit" size={15} />
                        </Link>
                        <button
                          onClick={(e) => deleteAppointment(appointment._id)}
                          className="btn btn-sm btn-soft-danger btn-icon"
                          title="Excluir consulta"
                          aria-label="Excluir consulta"
                        >
                          <Icon name="trash" size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
        {Array.isArray(appointments) && appointments.length === 0 ? (
          <div className="empty">Nenhuma consulta marcada.</div>
        ) : (
          <div className="table-footer">
            <span>
              {appointments?.length ?? 0} {appointments?.length === 1 ? "consulta" : "consultas"}
            </span>
          </div>
        )}
      </div>

      {error && <div className="alert alert-error">{error}</div>}
    </>
  );
}
