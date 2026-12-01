/**
 * clima.js — Consumo da API pública Open-Meteo (temperatura e umidade atuais).
 * A cidade escolhida pelo usuário fica salva no localStorage.
 */

const OPEN_METEO_URL = 'https://api.open-meteo.com/v1/forecast';
const CIDADE_KEY = 'paolab:cidade';

export const CIDADES = [
  { nome: 'Guarapuava - PR', lat: -25.39, lon: -51.46 },
  { nome: 'Curitiba - PR', lat: -25.43, lon: -49.27 },
  { nome: 'Irati - PR', lat: -25.47, lon: -50.65 },
  { nome: 'Ponta Grossa - PR', lat: -25.09, lon: -50.16 },
  { nome: 'São Paulo - SP', lat: -23.55, lon: -46.63 },
];

export function cidadeSalva() {
  const nome = localStorage.getItem(CIDADE_KEY);
  return CIDADES.find((c) => c.nome === nome) || CIDADES[0];
}

export function salvarCidade(nome) {
  localStorage.setItem(CIDADE_KEY, nome);
}

/**
 * Busca o clima atual da cidade. Lança erro se a API falhar
 * (rede, timeout de 6s ou resposta inválida) — quem chama trata no catch.
 * @param {object} cidade
 * @param {boolean} simularFalha força um erro (usado no botão "Simular falha")
 */
export async function buscarClima(cidade, simularFalha = false) {
  const controle = new AbortController();
  const timeout = setTimeout(() => controle.abort(), 6000);
  const base = simularFalha ? 'https://api.open-meteo.com/v1/endpoint-invalido' : OPEN_METEO_URL;
  const url = `${base}?latitude=${cidade.lat}&longitude=${cidade.lon}&current=temperature_2m,relative_humidity_2m`;

  try {
    const resposta = await fetch(url, { signal: controle.signal });
    if (!resposta.ok) throw new Error(`Open-Meteo respondeu ${resposta.status}`);
    const dados = await resposta.json();
    return {
      temperatura: dados.current.temperature_2m,
      umidade: dados.current.relative_humidity_2m,
      cidade: cidade.nome,
    };
  } finally {
    clearTimeout(timeout);
  }
}

/** Mensagem curta sobre a condição de fermentação */
export function avaliarCondicao(temperatura) {
  if (temperatura < 18) return { texto: 'Ambiente frio: fermentação lenta', classe: 'text-info' };
  if (temperatura > 28)
    return { texto: 'Ambiente quente: fermentação rápida', classe: 'text-danger' };
  return { texto: 'Condição ideal de fermentação', classe: 'text-success' };
}
