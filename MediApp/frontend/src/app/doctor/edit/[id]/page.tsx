"use client";
import React from "react";
import Link from "next/link";
import Icon from "../../../components/Icon";
import PageHeader from "../../../components/PageHeader";

export default function DoctorEdit() {
  return (
    <>
      <PageHeader
        eyebrow="Equipe"
        title="Editar médico"
        back={{ href: "/doctor/list", label: "Voltar aos médicos" }}
      />
      <div className="card glass form-card--narrow">
        <div className="form-section-title">
          <span className="badge-icon">
            <Icon name="edit" size={20} />
          </span>
          Em breve
        </div>
        <p className="page-subtitle">
          A edição de médicos ainda não está disponível nesta versão.
        </p>
        <div className="form-actions">
          <Link href="/doctor/list" className="btn btn-primary">
            Voltar à lista
          </Link>
        </div>
      </div>
    </>
  );
}
