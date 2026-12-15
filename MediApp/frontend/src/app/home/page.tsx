"use client";
import React from "react";
import Link from "next/link";
import Icon, { IconName } from "../components/Icon";

const MODULES: {
  title: string;
  desc: string;
  icon: IconName;
  green?: boolean;
  create: { href: string; label: string };
  list: { href: string; label: string };
}[] = [
  {
    title: "Médicos",
    desc: "Equipe do consultório, especialidades, CRM e contatos.",
    icon: "stethoscope",
    create: { href: "/doctor/create", label: "Novo médico" },
    list: { href: "/doctor/list", label: "Ver médicos" },
  },
  {
    title: "Pacientes",
    desc: "Cadastro com data de nascimento, e-mail e telefone.",
    icon: "users",
    green: true,
    create: { href: "/pacient/create", label: "Novo paciente" },
    list: { href: "/pacient/list", label: "Ver pacientes" },
  },
  {
    title: "Consultas",
    desc: "Agenda por médico e paciente, com edição e receitas.",
    icon: "calendar",
    green: true,
    create: { href: "/appointment/create", label: "Nova consulta" },
    list: { href: "/appointment/list", label: "Ver agenda" },
  },
  {
    title: "Receitas",
    desc: "Medicamentos, dosagem e instruções, em PDF ou arquivo anexo.",
    icon: "file",
    create: { href: "/prescription/create", label: "Nova receita" },
    list: { href: "/prescription/upload", label: "Gerenciar receitas" },
  },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div>
          <div className="eyebrow">Painel do consultório</div>
          <h1>Tudo do atendimento em um só lugar.</h1>
          <p>
            Acompanhe a equipe, os pacientes e a agenda, e emita receitas sem
            sair do painel.
          </p>
          <div className="hero__actions">
            <Link href="/appointment/create" className="btn btn-action">
              <Icon name="plus" size={18} />
              Nova consulta
            </Link>
            <Link href="/pacient/create" className="btn btn-ghost">
              <Icon name="users" size={18} />
              Cadastrar paciente
            </Link>
          </div>
        </div>

        <div className="hero__art">
          <div className="hero__glass">
            <svg className="pulse-line" viewBox="0 0 300 46" preserveAspectRatio="none" aria-hidden="true">
              <path
                d="M0 26h70l10-14 12 30 14-40 12 34 8-10h174"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <div className="hero__glass-row">
              <span className="dot">
                <Icon name="calendar" size={18} />
              </span>
              <div>
                <strong>Agenda organizada</strong>
                <span>Consultas por médico, paciente e horário</span>
              </div>
            </div>
            <div className="hero__glass-row">
              <span className="dot">
                <Icon name="pill" size={18} />
              </span>
              <div>
                <strong>Receitas prontas</strong>
                <span>Gere o PDF ou envie o arquivo da receita</span>
              </div>
            </div>
            <div className="hero__glass-row">
              <span className="dot">
                <Icon name="shield" size={18} />
              </span>
              <div>
                <strong>Acesso protegido</strong>
                <span>Somente a equipe autenticada vê os dados</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="modules">
        {MODULES.map((m) => (
          <article key={m.title} className="module glass">
            <div className="module__head">
              <span className={`badge-icon${m.green ? " badge-icon--green" : ""}`}>
                <Icon name={m.icon} size={22} />
              </span>
              <h2 className="module__title">{m.title}</h2>
            </div>
            <p className="module__desc">{m.desc}</p>
            <div className="module__actions">
              <Link href={m.create.href} className="btn btn-primary btn-sm">
                <Icon name="plus" size={16} />
                {m.create.label}
              </Link>
              <Link href={m.list.href} className="btn btn-ghost btn-sm">
                <Icon name="list" size={16} />
                {m.list.label}
              </Link>
            </div>
          </article>
        ))}
      </div>

      <div className="extra glass">
        <div className="extra__text">
          <span className="badge-icon">
            <Icon name="globe" size={20} />
          </span>
          <div>
            <h3>Fake API</h3>
            <p>Consulta de exemplo a uma API pública de usuários.</p>
          </div>
        </div>
        <Link href="/fake-api" className="btn btn-ghost btn-sm">
          Acessar
          <Icon name="arrowRight" size={16} />
        </Link>
      </div>
    </>
  );
}
