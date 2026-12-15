"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Icon from "../../components/Icon";
import PageHeader from "../../components/PageHeader";
import { formatDate } from "../../lib/format";

export default function PrescriptionCreate() {
  useEffect(() => {
    fetch("http://127.0.0.1:3001/prescriptions", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: sessionStorage.getItem("token") || "",
      },
    })
      .then((response) => response.json())
      .then((data) => {
        setPrescriptions(data);
      });
  }, []);

  const [file, setFile] = useState<File>();
  const [error, setError] = useState<string | unknown>("");

  const [prescriptions, setPrescriptions] = useState(new Array());

  const uploadPrescription = async (id: any) => {
    if (!file) {
      setError("Escolha um arquivo antes de enviar.");
      return;
    }
    try {
      // FormData monta o multipart com o boundary; o Content-Type não deve ser definido à mão
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch(
        "http://127.0.0.1:3001/uploadPrescription/" + id,
        {
          method: "POST",
          headers: {
            Authorization: sessionStorage.getItem("token") || "",
          },
          body: formData,
        }
      );

      if (!res.ok) throw new Error(await res.text());
      window.location.reload();
    } catch (error) {
      setError(error);
    }
  };

  const showFile = async (id: any) => {
    try {
      const res = await fetch("http://127.0.0.1:3001/readPrescription/" + id, {
        method: "GET",
        headers: {
          Authorization: sessionStorage.getItem("token") || "",
        },
      });

      if (!res.ok) throw new Error(await res.text());

      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = id + ".pdf";
      link.click();
    } catch (error) {
      setError(error);
    }
  };

  const generatePrescription = async (id: any) => {
    try {
      const res = await fetch(
        "http://127.0.0.1:3001/generatePrescription/" + id,
        {
          method: "GET",
          headers: {
            Authorization: sessionStorage.getItem("token") || "",
          },
        }
      );

      // handle the error
      if (!res.ok) throw new Error(await res.text());

      const content = await res.json();

      if (content._id) {
        window.location.reload();
      } else {
        setError(content.error);
      }
    } catch (error) {
      setError(error);
    }
  };

  return (
    <>
      <PageHeader
        eyebrow="Receitas"
        title="Receitas"
        subtitle="Gere o PDF da receita ou anexe o arquivo; depois é só baixar."
        back={{ href: "/home", label: "Voltar ao início" }}
        actions={
          <Link href="/appointment/list" className="btn btn-primary">
            <Icon name="calendar" size={18} />
            Ir para consultas
          </Link>
        }
      />

      <div className="table-card glass">
        <div className="table-scroll">
          <table className="data-table">
            <thead>
              <tr>
                <th>Data</th>
                <th>Medicamento</th>
                <th>Dosagem</th>
                <th>Instruções</th>
                <th className="col-actions">Arquivo</th>
              </tr>
            </thead>

            <tbody className="doctors" id="doctors">
              {!!prescriptions &&
                prescriptions.map((prescription: any, index) => (
                  <tr key={prescription._id || prescription.id || index}>
                    <td>{formatDate(prescription.date)}</td>
                    <td>
                      <div className="person">
                        <span className="badge-icon badge-icon--green" style={{ width: 36, height: 36, borderRadius: 11 }}>
                          <Icon name="pill" size={16} />
                        </span>
                        <span className="cell-strong">{prescription.medicine}</span>
                      </div>
                    </td>
                    <td>{prescription.dosage}</td>
                    <td style={{ maxWidth: 260 }}>{prescription.instructions}</td>
                    <td className="col-actions">
                      <div className="row-actions">
                        {!prescription.file && (
                          <label className="file-input">
                            <Icon name="file" size={15} />
                            {file ? file.name : "Escolher arquivo"}
                            <input
                              type="file"
                              name="file"
                              onChange={(e) => setFile(e.target.files?.[0])}
                            />
                          </label>
                        )}
                        {!prescription.file && (
                          <button
                            onClick={(e) => uploadPrescription(prescription._id)}
                            className="btn btn-sm btn-soft-teal"
                          >
                            <Icon name="upload" size={15} />
                            Enviar
                          </button>
                        )}
                        {!prescription.file && (
                          <button
                            onClick={(e) => generatePrescription(prescription._id)}
                            className="btn btn-sm btn-action"
                          >
                            <Icon name="sparkle" size={15} />
                            Gerar PDF
                          </button>
                        )}
                        {prescription.file && (
                          <>
                            <span className="badge badge-green">
                              <Icon name="check" size={14} />
                              Arquivo anexado
                            </span>
                            <button
                              onClick={(e) => showFile(prescription._id)}
                              className="btn btn-sm btn-soft-navy"
                            >
                              <Icon name="download" size={15} />
                              Baixar
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
        {Array.isArray(prescriptions) && prescriptions.length === 0 ? (
          <div className="empty">Nenhuma receita cadastrada.</div>
        ) : (
          <div className="table-footer">
            <span>
              {prescriptions?.length ?? 0} {prescriptions?.length === 1 ? "receita" : "receitas"}
            </span>
          </div>
        )}
      </div>
      {!!error && <div className="alert alert-error">{String(error)}</div>}
    </>
  );
}
