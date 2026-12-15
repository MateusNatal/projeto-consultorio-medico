"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import Icon from "../../../components/Icon";
import PageHeader from "../../../components/PageHeader";

export default function PacientEdit(params: any) {
  const router = useRouter();

  const [name, setName] = useState<string>("");
  const [birthDate, setBirthDate] = useState<string>();
  const [email, setEmail] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [pacient, setPacient] = useState({ name, birthDate, email, phone });

  const id = params.params.id;

  useEffect(() => {
    fetch("http://127.0.0.1:3001/getPacient/" + id, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: sessionStorage.getItem("token") || "",
      },
    })
      .then((response) => response.json())
      .then((data) => {
        // Mantém o formato yyyy-mm-dd, que o input type="date" e o backend entendem
        data.birthDate = data.birthDate ? data.birthDate.substring(0, 10) : "";
        setPacient(data);
      });
  }, [id]);

  const edit = async (e: any) => {
    e.preventDefault();
    setError(null);

    //Caso a variavel esteja vazia, vamos usar o valor que foi carregado pela página, caso ela esteja preenchida, vamos colocar o novo valor
    const formData = {
      name: name || pacient.name,
      birthDate: birthDate || pacient.birthDate,
      email: email || pacient.email,
      phone: phone || pacient.phone,
    };

    const add = await fetch("http://127.0.0.1:3001/pacients/" + id, {
      method: "PUT",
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
  };

  return (
    <>
      <PageHeader
        eyebrow="Cadastro"
        title="Editar paciente"
        subtitle="Altere apenas o que mudou; os demais campos mantêm o valor atual."
        back={{ href: "/pacient/list", label: "Voltar aos pacientes" }}
      />

      {/* key: recria o formulário quando os dados chegam, para os campos aparecerem preenchidos */}
      <form
        key={String((pacient as { _id?: string })._id ?? "carregando")}
        className="form-card glass"
        onSubmit={edit}
      >
        <div className="form-section-title">
          <span className="badge-icon badge-icon--green">
            <Icon name="edit" size={20} />
          </span>
          Dados do paciente
        </div>

        <div className="form-grid">
          <div className="field field--full">
            <label htmlFor="pacient-name">Nome completo</label>
            <input
              id="pacient-name"
              type="text"
              defaultValue={pacient.name}
              name="name"
              className="input"
              onChange={(e: any) => setName(e.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="pacient-birth">Data de nascimento</label>
            <input
              id="pacient-birth"
              type="date"
              name="birthDate"
              defaultValue={pacient.birthDate}
              className="input"
              onChange={(e: any) => setBirthDate(e.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="pacient-phone">Telefone</label>
            <input
              id="pacient-phone"
              name="phone"
              defaultValue={pacient.phone}
              placeholder="99 91234-5678"
              className="input"
              onChange={(e: any) => setPhone(e.target.value)}
            />
          </div>
          <div className="field field--full">
            <label htmlFor="pacient-email">E-mail</label>
            <input
              id="pacient-email"
              name="email"
              defaultValue={pacient.email}
              className="input"
              onChange={(e: any) => setEmail(e.target.value)}
            />
          </div>
        </div>

        <div className="form-actions">
          <Link href="/pacient/list" className="btn btn-ghost">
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
