"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import Icon from "../../components/Icon";
import PageHeader from "../../components/PageHeader";

export default function DoctorCreate() {
  const router = useRouter();

  const [name, setName] = useState<string>("");
  const [login, setLogin] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [medicalSpecialty, setMedicalSpecialty] = useState<string>("");
  const [medicalRegistration, setMedicalRegistration] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [error, setError] = useState<string | null>(null);

  const addDoctor = async (e: any) => {
    e.preventDefault();
    setError(null);

    if (
      name != "" &&
      login != "" &&
      password != "" &&
      medicalSpecialty != "" &&
      medicalRegistration != "" &&
      email != "" &&
      phone != ""
    ) {
      const formData = {
        name: name,
        login: login,
        password: password,
        medicalSpecialty: medicalSpecialty,
        medicalRegistration: medicalRegistration,
        email: email,
        phone: phone,
      };

      const add = await fetch("http://127.0.0.1:3001/postDoctor", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: sessionStorage.getItem("token") || "",
        },
        body: JSON.stringify(formData),
      });

      const content = await add.json();

      if (content.login) {
        router.push("/home");
      } else {
        setError(content.error);
      }
    }
  };

  return (
    <>
      <PageHeader
        eyebrow="Equipe"
        title="Novo médico"
        subtitle="Cadastre o profissional e os dados de acesso ao sistema."
        back={{ href: "/home", label: "Voltar ao início" }}
      />

      <form className="form-card glass" onSubmit={addDoctor}>
        <div className="form-section-title">
          <span className="badge-icon">
            <Icon name="stethoscope" size={20} />
          </span>
          Dados do médico
        </div>

        <div className="form-grid">
          <div className="field field--full">
            <label htmlFor="doctor-name">Nome completo</label>
            <input
              id="doctor-name"
              type="text"
              name="name"
              className="input"
              placeholder="Dra. Helena Duarte"
              onChange={(e: any) => setName(e.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="doctor-specialty">Especialidade</label>
            <input
              id="doctor-specialty"
              name="medicalSpecialty"
              className="input"
              placeholder="Cardiologia"
              onChange={(e: any) => setMedicalSpecialty(e.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="doctor-crm">Registro (CRM)</label>
            <input
              id="doctor-crm"
              name="medicalRegistration"
              className="input"
              placeholder="CRM-MG 00000"
              onChange={(e: any) => setMedicalRegistration(e.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="doctor-email">E-mail</label>
            <input
              id="doctor-email"
              name="email"
              className="input"
              placeholder="nome@clinica.com"
              onChange={(e: any) => setEmail(e.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="doctor-phone">Telefone</label>
            <input
              id="doctor-phone"
              name="phone"
              placeholder="99 91234-5678"
              className="input"
              onChange={(e: any) => setPhone(e.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="doctor-login">Login</label>
            <input
              id="doctor-login"
              name="login"
              className="input"
              placeholder="usuário de acesso"
              autoComplete="off"
              onChange={(e: any) => setLogin(e.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="doctor-password">Senha</label>
            <input
              id="doctor-password"
              name="password"
              type="password"
              className="input"
              placeholder="••••••••"
              autoComplete="new-password"
              onChange={(e: any) => setPassword(e.target.value)}
            />
          </div>
        </div>

        <div className="form-actions">
          <Link href="/home" className="btn btn-ghost">
            Cancelar
          </Link>
          <button className="btn btn-action">
            <Icon name="check" size={18} />
            Cadastrar médico
          </button>
        </div>
        {error && <div className="alert alert-error">{error}</div>}
      </form>
    </>
  );
}
