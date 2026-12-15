"use client";
import React, { useEffect, useState } from "react"; // HOOK = gancho
import Link from "next/link";
import Icon from "../../components/Icon";
import PageHeader from "../../components/PageHeader";
import { initials } from "../../lib/format";

export default function DoctorList() {
  const [doctors, setDoctors] = useState<any[]>([]); // Tipando como array de qualquer coisa
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const token = sessionStorage.getItem("token");

    if (!token) {
      setError(
        "Você precisa estar autenticado para visualizar a lista de médicos."
      );
      return;
    }

    fetch("http://127.0.0.1:3001/doctors", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: sessionStorage.getItem("token") || "",
      },
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Falha na autenticação. Erro 401.");
        }
        return response.json();
      })
      .then((data) => {
        if (Array.isArray(data)) {
          setDoctors(data); // Agora sabemos que data é um array
        } else {
          setError("Erro: resposta da API não é um array.");
        }
      })
      .catch((error) => {
        setError(error.message); // Trata o erro de forma adequada
      });
  }, []); // A dependência foi corrigida para o array vazio, rodando uma vez na montagem

  const deleteDoctor = async (id: any) => {
    const token = sessionStorage.getItem("token");

    if (!token) {
      setError("Você precisa estar autenticado para excluir um médico.");
      return;
    }

    try {
      const response = await fetch(`http://127.0.0.1:3001/doctors/${id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: sessionStorage.getItem("token") || "",
        },
      });

      const content = await response.json();

      if (response.ok && content?._id) {
        window.location.reload();
      } else {
        setError(content.error || "Erro desconhecido ao excluir o médico.");
      }
    } catch (err) {
      setError("Erro na requisição para excluir o médico.");
    }
  };

  return (
    <>
      <PageHeader
        eyebrow="Equipe"
        title="Médicos"
        subtitle="Profissionais do consultório, especialidades e contatos."
        back={{ href: "/home", label: "Voltar ao início" }}
        actions={
          <Link href="/doctor/create" className="btn btn-primary">
            <Icon name="plus" size={18} />
            Novo médico
          </Link>
        }
      />

      <div className="table-card glass">
        <div className="table-scroll">
          <table className="data-table">
            <thead>
              <tr>
                <th>Médico</th>
                <th>Especialidade</th>
                <th>Registro (CRM)</th>
                <th>Contato</th>
                <th className="col-actions">Ações</th>
              </tr>
            </thead>

            <tbody id="doctors">
              {!!doctors &&
                doctors.map((doctor: any) => (
                  <tr key={doctor._id}>
                    <td>
                      <div className="person">
                        <span className="avatar">{initials(doctor.name)}</span>
                        <div className="person__meta">
                          <span className="cell-strong">{doctor.name}</span>
                          <span className="person__sub">@{doctor.login}</span>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className="badge badge-teal">{doctor.medicalSpecialty}</span>
                    </td>
                    <td>{doctor.medicalRegistration}</td>
                    <td>
                      <div className="person__meta">
                        <span>{doctor.email}</span>
                        <span className="person__sub">{doctor.phone}</span>
                      </div>
                    </td>
                    <td className="col-actions">
                      <div className="row-actions">
                        <Link
                          href={`/doctor/edit/${doctor._id}`}
                          className="btn btn-sm btn-soft-navy"
                        >
                          <Icon name="edit" size={15} />
                          Editar
                        </Link>
                        <button
                          onClick={(e) => deleteDoctor(doctor._id)}
                          className="btn btn-sm btn-soft-danger"
                        >
                          <Icon name="trash" size={15} />
                          Excluir
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
        {doctors.length === 0 && !error ? (
          <div className="empty">Nenhum médico cadastrado ainda.</div>
        ) : (
          <div className="table-footer">
            <span>
              {doctors.length} {doctors.length === 1 ? "médico" : "médicos"}
            </span>
          </div>
        )}
      </div>

      {error && <div className="alert alert-error">{error}</div>}
    </>
  );
}
