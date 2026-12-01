/**
 * ui.js — Componentes de interface reutilizáveis (criados via jQuery).
 */

import { estaOffline } from './api.js';

export function escapar(texto) {
  return $('<div>')
    .text(texto ?? '')
    .html();
}

export function estrelas(nota) {
  let html = '';
  for (let i = 1; i <= 5; i++) {
    html += `<span class="material-symbols-outlined pl-star ${i <= nota ? 'fill-1 text-warning' : 'text-muted'}">star</span>`;
  }
  return html;
}

export function mediaNotas(exp) {
  const { geral, miolo, crosta } = exp.avaliacao;
  return ((geral + miolo + crosta) / 3).toFixed(1);
}

export function textoClima(exp) {
  if (!exp.clima || exp.clima.temperatura === null || exp.clima.temperatura === undefined) {
    return 'Sem registro';
  }
  return `${exp.clima.temperatura}°C &bull; ${exp.clima.umidade}%`;
}

/** Card de experimento (mesmo componente em todas as telas) */
export function criarCard(exp, comAcoes = false) {
  const acoes = comAcoes
    ? `<div class="d-flex gap-1">
         <button type="button" class="btn btn-sm btn-outline-danger py-1 px-2 font-mono btn-excluir" data-id="${exp.id}">Excluir</button>
         <a href="novo-experimento.html?id=${exp.id}" class="btn btn-sm btn-outline-secondary py-1 px-2 font-mono">Editar</a>
       </div>`
    : '';

  const $card = $(`
    <div class="col-12 col-md-6 col-xl-4 card-experimento">
      <article class="card pl-card pl-card-hover h-100 shadow-sm">
        <div class="card-body d-flex flex-column">
          <div class="d-flex justify-content-between align-items-start mb-2">
            <span class="badge pl-badge pl-badge-category font-mono">${escapar(exp.categoria)}</span>
            <div class="d-flex align-items-center gap-2">
              <button type="button" class="btn btn-link p-0 btn-favorito" data-id="${exp.id}"
                aria-label="Favoritar" title="${exp.favorito ? 'Remover dos favoritos' : 'Favoritar'}">
                <span class="material-symbols-outlined text-danger ${exp.favorito ? 'fill-1' : ''}">favorite</span>
              </button>
              <span class="badge bg-light text-dark border font-mono">
                <span class="material-symbols-outlined fill-1 text-warning align-middle" style="font-size: 0.9rem">star</span>
                ${mediaNotas(exp)}
              </span>
            </div>
          </div>
          <h3 class="card-title font-heading fs-5 fw-bold mb-1">
            <a href="detalhes-experimento.html?id=${exp.id}" class="text-decoration-none" style="color: var(--pl-brown-900)">${escapar(exp.nome)}</a>
          </h3>
          <small class="text-muted font-mono mb-3">${escapar(exp.data)} &bull; ${exp.farinha_g}g de farinha</small>
          <div class="pl-metricas font-mono mb-3">
            <div class="pl-metrica"><span>Hidratação</span><strong>${exp.hidratacao_pct}%</strong></div>
            <div class="pl-metrica"><span>Fermentação</span><strong>${exp.fermentacao_horas}h</strong></div>
            <div class="pl-metrica pl-metrica-clima"><span>Clima</span><strong>${textoClima(exp)}</strong></div>
          </div>
          <div class="mt-auto d-flex justify-content-between align-items-center pt-2 border-top">
            ${acoes}
            <a href="detalhes-experimento.html?id=${exp.id}" class="btn btn-sm btn-pl-secondary py-1 px-2 font-mono ms-auto">Ver Ficha &rarr;</a>
          </div>
        </div>
      </article>
    </div>`);
  return $card;
}

/** Toast de feedback (componente JS do Bootstrap) */
export function toast(mensagem, tipo = 'success') {
  let $area = $('#toastArea');
  if (!$area.length) {
    $area = $(
      '<div id="toastArea" class="toast-container position-fixed top-0 end-0 p-3" style="z-index: 2000"></div>'
    );
    $('body').append($area);
  }
  const $toast = $(`
    <div class="toast align-items-center text-bg-${tipo} border-0" role="alert" aria-live="assertive" aria-atomic="true">
      <div class="d-flex">
        <div class="toast-body">${escapar(mensagem)}</div>
        <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Fechar"></button>
      </div>
    </div>`);
  $area.append($toast);
  new window.bootstrap.Toast($toast[0], { delay: 3500 }).show();
}

/** Aviso fixo quando a aplicação está usando o modo localStorage */
export function mostrarModoDados() {
  if (!estaOffline()) return;
  $('main').prepend(`
    <div class="alert alert-warning font-mono py-2 small d-flex align-items-center gap-2" role="status">
      <span class="material-symbols-outlined fs-6">database</span>
      JSON Server indisponível: dados salvos no navegador (localStorage).
    </div>`);
}

/** Modal de exclusão compartilhado */
export function modalExclusaoHtml() {
  return `
  <div class="modal fade" id="modalExcluir" tabindex="-1" aria-labelledby="modalExcluirLabel" aria-hidden="true">
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content pl-modal">
        <div class="modal-header border-0">
          <h2 class="modal-title font-heading fs-5 fw-bold" id="modalExcluirLabel">Excluir experimento?</h2>
          <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Fechar"></button>
        </div>
        <div class="modal-body font-mono small">
          Tem certeza que deseja remover <strong id="modalExcluirNome"></strong>? Esta ação é permanente.
        </div>
        <div class="modal-footer border-0">
          <button type="button" class="btn btn-pl-secondary" data-bs-dismiss="modal">Cancelar</button>
          <button type="button" class="btn btn-pl-danger" id="btnConfirmarExclusao">Sim, excluir</button>
        </div>
      </div>
    </div>
  </div>`;
}
