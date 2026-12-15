"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import Icon from "../../components/Icon";
import PageHeader from "../../components/PageHeader";

export default function PacientCreate() {
  const router = useRouter();

  const [name, setName] = useState<string>("");
  const [birthDate, setBirthDate] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [error, setError] = useState<string | null>(null);

  const addPacient = async (e: any) => {
    e.preventDefault();
    setError(null);

    if (name != "" && birthDate != "" && email != "" && phone != "") {
      const formData = {
        name: name,
        birthDate: birthDate,
        email: email,
        phone: phone,
      };

      const add = await fetch("http://127.0.0.1:3001/postPacient", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: sessionStorage.getItem("token") || "",
        },
        body: JSON.stringify(formData),
      });

      const content = await add.json();

      if (content.name) {
        router.push("/home");
      } else {
        setError(content.error);
      }
    }
  };

  return (
    <>
      <PageHeader
        eyebrow="Cadastro"
        title="Novo paciente"
        subtitle="Preencha os dados pessoais e de contato do paciente."
        back={{ href: "/home", label: "Voltar ao início" }}
      />

      <form className="form-card glass" onSubmit={addPacient}>
        <div className="form-section-title">
          <span className="badge-icon badge-icon--green">
            <Icon name="user" size={20} />
          </span>
          Dados do paciente
        </div>

        <div className="form-grid">
          <div className="field field--full">
            <label htmlFor="pacient-name">Nome completo</label>
            <input
              id="pacient-name"
              type="text"
              name="name"
              className="input"
              placeholder="Ana Beatriz Lima"
              onChange={(e: any) => setName(e.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="pacient-birth">Data de nascimento</label>
            <input
              id="pacient-birth"
              type="date"
              name="birthDate"
              className="input"
              onChange={(e: any) => setBirthDate(e.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="pacient-phone">Telefone</label>
            <input
              id="pacient-phone"
              type="phone"
              name="phone"
              placeholder="99 91234-5678"
              className="input"
              onChange={(e: any) => setPhone(e.target.value)}
            />
            <span className="hint">Formato: DDD + número com 9 dígitos.</span>
          </div>
          <div className="field field--full">
            <label htmlFor="pacient-email">E-mail</label>
            <input
              id="pacient-email"
              type="email"
              name="email"
              className="input"
              placeholder="paciente@email.com"
              onChange={(e: any) => setEmail(e.target.value)}
            />
          </div>
        </div>

        <div className="form-actions">
          <Link href="/home" className="btn btn-ghost">
            Cancelar
          </Link>
          <button className="btn btn-action">
            <Icon name="check" size={18} />
            Cadastrar paciente
          </button>
        </div>
        {error && <div className="alert alert-error">{error}</div>}
      </form>
    </>
  );
}
