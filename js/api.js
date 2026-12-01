/**
 * api.js — Comunicação com a API fake (JSON Server).
 *
 * Em desenvolvimento (localhost) as requisições vão para o JSON Server
 * (`npm run server` → http://localhost:3000).
 * No GitHub Pages não existe servidor, então o módulo usa o mesmo db.json
 * (publicado como arquivo estático) como carga inicial e grava as
 * alterações no localStorage, mantendo a mesma interface assíncrona.
 */

const LOCAL_HOSTS = ['localhost', '127.0.0.1'];
export const API_URL = 'http://localhost:3000';
const DB_KEY = 'paolab:db';

let modoOffline = !LOCAL_HOSTS.includes(window.location.hostname);

export function estaOffline() {
  return modoOffline;
}

/* ---------- Banco local (fallback para o GitHub Pages) ---------- */

async function carregarDbLocal() {
  const salvo = localStorage.getItem(DB_KEY);
  if (salvo) return JSON.parse(salvo);

  const resposta = await fetch('db.json');
  const db = await resposta.json();
  localStorage.setItem(DB_KEY, JSON.stringify(db));
  return db;
}

async function requisicaoLocal(caminho, { method = 'GET', body } = {}) {
  const db = await carregarDbLocal();
  const [, colecao, idTexto] = caminho.split('/');
  const lista = db[colecao] || [];
  const id = Number(idTexto);
  const dados = body ? JSON.parse(body) : null;
  let resultado = null;

  if (method === 'GET') {
    resultado = idTexto ? lista.find((item) => item.id === id) : lista;
    if (idTexto && !resultado) throw new Error('Registro não encontrado (404)');
  } else if (method === 'POST') {
    const novoId = lista.reduce((max, item) => Math.max(max, item.id), 0) + 1;
    resultado = { ...dados, id: novoId };
    lista.push(resultado);
  } else if (method === 'PUT' || method === 'PATCH') {
    const indice = lista.findIndex((item) => item.id === id);
    if (indice < 0) throw new Error('Registro não encontrado (404)');
    lista[indice] = method === 'PUT' ? { ...dados, id } : { ...lista[indice], ...dados };
    resultado = lista[indice];
  } else if (method === 'DELETE') {
    db[colecao] = lista.filter((item) => item.id !== id);
    resultado = {};
  }

  if (method !== 'GET') {
    db[colecao] = db[colecao] || lista;
    localStorage.setItem(DB_KEY, JSON.stringify(db));
  }
  return resultado;
}

/* ---------- Requisição principal ---------- */

async function requisicao(caminho, opcoes = {}) {
  if (modoOffline) return requisicaoLocal(caminho, opcoes);

  try {
    const resposta = await fetch(`${API_URL}${caminho}`, {
      headers: { 'Content-Type': 'application/json' },
      ...opcoes,
    });
    if (!resposta.ok) throw new Error(`Erro HTTP ${resposta.status}`);
    return await resposta.json();
  } catch (erro) {
    // TypeError = servidor fora do ar / sem rede → usa o modo local
    if (erro instanceof TypeError) {
      console.warn('JSON Server indisponível, usando localStorage.', erro);
      modoOffline = true;
      return requisicaoLocal(caminho, opcoes);
    }
    throw erro;
  }
}

/* ---------- Experimentos ---------- */

export const listarExperimentos = () => requisicao('/experimentos');
export const buscarExperimento = (id) => requisicao(`/experimentos/${id}`);
export const criarExperimento = (dados) =>
  requisicao('/experimentos', { method: 'POST', body: JSON.stringify(dados) });
export const atualizarExperimento = (id, dados) =>
  requisicao(`/experimentos/${id}`, { method: 'PUT', body: JSON.stringify(dados) });
export const alternarFavorito = (id, favorito) =>
  requisicao(`/experimentos/${id}`, { method: 'PATCH', body: JSON.stringify({ favorito }) });
export const excluirExperimento = (id) => requisicao(`/experimentos/${id}`, { method: 'DELETE' });

/* ---------- Farinhas (segunda entidade) ---------- */

export const listarFarinhas = () => requisicao('/farinhas');
