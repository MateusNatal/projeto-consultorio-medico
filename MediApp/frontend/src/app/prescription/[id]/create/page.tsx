"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import Icon from "../../../components/Icon";
import PageHeader from "../../../components/PageHeader";

export default function PrescriptionCreate(params: any) {
  const router = useRouter();

  const [date, setDate] = useState<string>("");
  const [medicine, setMedicine] = useState<string>("");
  const [dosage, setDosage] = useState<string>("");
  const [instructions, setInstructions] = useState<string>("");
  const [error, setError] = useState<string | null>(null);

  const appointmentId = params.params.id;

  const addPrescription = async (e: any) => {
    e.preventDefault();
    setError(null);

    // Verifique se todos os campos obrigatórios estão preenchidos
    if (!date || !medicine || !dosage) {
      setError("Por favor, preencha todos os campos obrigatórios.");
      return;
    }

    const formData = {
      date: date,
      appointmentId: appointmentId,
      medicine: medicine,
      dosage: dosage,
      instructions: instructions,
    };

    try {
      // Envia os dados para o servidor
      const add = await fetch("http://127.0.0.1:3001/postPrescription", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: sessionStorage.getItem("token") || "",
        },
        body: JSON.stringify(formData),
      });

      if (!add.ok) {
        const content = await add.json();
        console.error("Erro no servidor:", content); // Exibe a resposta do erro do servidor
        setError(content.error || "Erro desconhecido no servidor.");
        return;
      }

      const content = await add.json();

      if (content.date) {
        // Se a prescrição foi criada com sucesso, redirecione para a página home
        router.push("/home");
      } else {
        setError(content.error || "Erro desconhecido.");
      }
    } catch (err) {
      console.error("Erro ao enviar a prescrição:", err);
      setError("Erro ao conectar com o servidor.");
    }
  };

  return (
    <>
      <PageHeader
        eyebrow="Receitas"
        title="Nova receita"
        subtitle="Informe o medicamento, a dosagem e as orientações ao paciente."
        back={{ href: "/home", label: "Voltar ao início" }}
      />

      <form className="form-card glass" onSubmit={addPrescription}>
        <div className="form-section-title">
          <span className="badge-icon">
            <Icon name="pill" size={20} />
          </span>
          Prescrição
        </div>

        <div className="form-grid">
          <div className="field">
            <label htmlFor="prescription-date">Data da receita</label>
            <input
              id="prescription-date"
              type="date"
              name="date"
              className="input"
              value={date}
              onChange={(e: any) => setDate(e.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="prescription-dosage">Dosagem</label>
            <input
              id="prescription-dosage"
              name="dosage"
              className="input"
              placeholder="1 comprimido a cada 8 horas"
              value={dosage}
              onChange={(e: any) => setDosage(e.target.value)}
            />
          </div>
          <div className="field field--full">
            <label htmlFor="prescription-medicine">Medicamento</label>
            <input
              id="prescription-medicine"
              name="medicine"
              className="input"
              placeholder="Nome e concentração, ex.: Dipirona 500 mg"
              value={medicine}
              onChange={(e: any) => setMedicine(e.target.value)}
            />
          </div>
          <div className="field field--full">
            <label htmlFor="prescription-instructions">Instruções</label>
            <textarea
              id="prescription-instructions"
              name="instructions"
              className="input"
              placeholder="Orientações de uso para o paciente (opcional)"
              value={instructions}
              onChange={(e: any) => setInstructions(e.target.value)}
            />
          </div>
        </div>

        <div className="form-actions">
          <Link href="/home" className="btn btn-ghost">
            Cancelar
          </Link>
          <button type="submit" className="btn btn-action">
            <Icon name="check" size={18} />
            Salvar receita
          </button>
        </div>
        {error && <div className="alert alert-error">{error}</div>}
      </form>
    </>
  );
}
