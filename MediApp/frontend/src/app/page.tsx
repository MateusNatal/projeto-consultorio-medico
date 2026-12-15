"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Icon from "./components/Icon";

export default function Home() {
  const router = useRouter();
  const [login, setLogin] = useState<string>(""); //hook
  const [password, setPassword] = useState<string>("");
  const [error, setError] = useState<string | null>("");

  const authentication = async (e: any) => {
    e.preventDefault();
    setError(null);

    if (login != "" && password != "") {
      const formData = {
        login: login,
        password: password,
      };

      const add = await fetch("http://localhost:3001/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const content = await add.json();
      if (content.token) {
        sessionStorage.setItem("token", content.token);
        router.push("/home");
      } else {
        setError(content.error);
      }
    }
  };
  return (
    <div className="auth">
      <section className="auth__panel">
        <div className="auth__logo">
          <img src="/brand/logo-light.png" alt="MediApp" />
        </div>

        <svg className="auth__deco" viewBox="0 0 100 100" aria-hidden="true">
          <path
            d="M38 6h24a6 6 0 0 1 6 6v20h20a6 6 0 0 1 6 6v24a6 6 0 0 1-6 6H68v20a6 6 0 0 1-6 6H38a6 6 0 0 1-6-6V68H12a6 6 0 0 1-6-6V38a6 6 0 0 1 6-6h20V12a6 6 0 0 1 6-6z"
            fill="#ffffff"
          />
        </svg>

        <div className="auth__headline">
          <div className="eyebrow">Consultório médico</div>
          <h1>
            Cuidado organizado, <em>da consulta à receita.</em>
          </h1>
          <p>
            Médicos, pacientes, agenda e receitas em um só lugar, com acesso
            protegido para a equipe do consultório.
          </p>
          <div className="auth__features">
            <div className="auth__feature">
              <span className="dot">
                <Icon name="calendar" />
              </span>
              <div>
                <strong>Agenda de consultas</strong>
                <span>Marque, remarque e acompanhe cada atendimento.</span>
              </div>
            </div>
            <div className="auth__feature">
              <span className="dot">
                <Icon name="file" />
              </span>
              <div>
                <strong>Receitas em PDF</strong>
                <span>Gere a receita ou anexe o arquivo da consulta.</span>
              </div>
            </div>
            <div className="auth__feature">
              <span className="dot">
                <Icon name="shield" />
              </span>
              <div>
                <strong>Acesso seguro</strong>
                <span>Login com senha criptografada e sessão por token.</span>
              </div>
            </div>
          </div>
        </div>

        <div className="auth__legal">MediApp · Uso interno da equipe médica</div>
      </section>

      <div className="auth__form-wrap">
        <form className="auth__card glass" onSubmit={authentication}>
          <img className="auth__mark" src="/brand/mark.png" alt="" />
          <h2>Bem-vindo de volta</h2>
          <p>Entre com seu usuário e senha para acessar o painel.</p>

          <div className="auth__fields">
            <div className="field">
              <label htmlFor="login-user">Usuário</label>
              <div className="input-icon">
                <Icon name="user" size={18} />
                <input
                  id="login-user"
                  type="text"
                  name="name"
                  className="input"
                  placeholder="Seu login"
                  autoComplete="username"
                  onChange={(e: any) => setLogin(e.target.value)}
                />
              </div>
            </div>
            <div className="field">
              <label htmlFor="login-password">Senha</label>
              <div className="input-icon">
                <Icon name="lock" size={18} />
                <input
                  id="login-password"
                  name="login"
                  type="password"
                  className="input"
                  placeholder="Sua senha"
                  autoComplete="current-password"
                  onChange={(e: any) => setPassword(e.target.value)}
                />
              </div>
            </div>
          </div>

          <button className="btn btn-primary btn-block">
            Entrar
            <Icon name="arrowRight" size={18} />
          </button>

          {error && <div className="alert alert-error">{error}</div>}
        </form>
      </div>
    </div>
  );
}
