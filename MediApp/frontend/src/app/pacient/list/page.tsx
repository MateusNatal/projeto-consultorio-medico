"use client";
import React, { useEffect, useState } from "react"; // HOOK = gancho
import Link from "next/link";
import Icon from "../../components/Icon";
import PageHeader from "../../components/PageHeader";
import { formatDate, initials } from "../../lib/format";

export default function PacientList() {
  const [pacients, setPacients] = useState(new Array());
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("http://127.0.0.1:3001/pacients", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: sessionStorage.getItem("token") || "",
      },
    })
      .then((response) => response.json())
      .then((data) => setPacients(data));
  }, []);

  const deletePacient = async (id: any) => {
    const add = await fetch(`http://127.0.0.1:3001/pacients/${id}`, {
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
      setError(content?.error || "Erro ao excluir o paciente.");
    }
  };

  return (
    <>
      <PageHeader
        eyebrow="Cadastro"
        title="Pacientes"
        subtitle="Pessoas atendidas pelo consultório e seus contatos."
        back={{ href: "/home", label: "Voltar ao início" }}
        actions={
          <Link href="/pacient/create" className="btn btn-primary">
            <Icon name="plus" size={18} />
            Novo paciente
          </Link>
        }
      />

      <div className="table-card glass">
        <div className="table-scroll">
          <table className="data-table">
            <thead>
              <tr>
                <th>Paciente</th>
                <th>Nascimento</th>
                <th>E-mail</th>
                <th>Telefone</th>
                <th className="col-actions">Ações</th>
              </tr>
            </thead>

            <tbody className="pacients" id="pacients">
              {!!pacients &&
                pacients.map((pacient: any) => (
                  <tr key={pacient._id}>
                    <td>
                      <div className="person">
                        <span className="avatar avatar--green">{initials(pacient.name)}</span>
                        <span className="cell-strong">{pacient.name}</span>
                      </div>
                    </td>
                    <td>{formatDate(pacient.birthDate)}</td>
                    <td>{pacient.email}</td>
                    <td>{pacient.phone}</td>
                    <td className="col-actions">
                      <div className="row-actions">
                        <Link
                          href={`/pacient/edit/${pacient._id}`}
                          className="btn btn-sm btn-soft-navy"
                        >
                          <Icon name="edit" size={15} />
                          Editar
                        </Link>
                        <button
                          onClick={(e) => deletePacient(pacient._id)}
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
        {Array.isArray(pacients) && pacients.length === 0 ? (
          <div className="empty">Nenhum paciente cadastrado ainda.</div>
        ) : (
          <div className="table-footer">
            <span>
              {pacients?.length ?? 0} {pacients?.length === 1 ? "paciente" : "pacientes"}
            </span>
          </div>
        )}
      </div>

      {error && <div className="alert alert-error">{error}</div>}
    </>
  );
}
