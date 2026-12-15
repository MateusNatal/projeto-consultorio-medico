"use client";
import React, { useState } from "react";
import axios from "axios";
import Link from "next/link";
import Icon from "../components/Icon";
import PageHeader from "../components/PageHeader";
import { initials } from "../lib/format";

type FakeUser = {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
};

export default function FakeApi() {
  const [fakeApiData, setFakeApiData] = useState<FakeUser[] | null>(null);

  const requestFakeApi = async () => {
    try {
      const response = await axios.get(
        "https://jsonplaceholder.typicode.com/users"
      );
      setFakeApiData(response.data);
    } catch (e) {
      console.log(e);
    }
  };

  return (
    <>
      <PageHeader
        eyebrow="Integração"
        title="Fake API"
        subtitle="Exemplo de consulta a uma API pública (JSONPlaceholder) com usuários fictícios."
        back={{ href: "/home", label: "Voltar ao início" }}
        actions={
          <button className="btn btn-primary" onClick={(e) => requestFakeApi()}>
            <Icon name="search" size={18} />
            Buscar dados
          </button>
        }
      />

      <div className="table-card glass">
        <div className="table-scroll">
          <table className="data-table">
            <thead>
              <tr>
                <th>Nome</th>
                <th>Usuário</th>
                <th>E-mail</th>
                <th>Telefone</th>
              </tr>
            </thead>
            <tbody>
              {!!fakeApiData &&
                fakeApiData.map((data) => (
                  <tr key={data.id}>
                    <td>
                      <div className="person">
                        <span className="avatar">{initials(data.name)}</span>
                        <span className="cell-strong">{data.name}</span>
                      </div>
                    </td>
                    <td>@{data.username}</td>
                    <td>{data.email}</td>
                    <td>{data.phone}</td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
        {!fakeApiData && (
          <div className="empty">Clique em “Buscar dados” para carregar os usuários.</div>
        )}
      </div>
    </>
  );
}
