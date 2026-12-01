import { listarExperimentos, excluirExperimento, alternarFavorito } from '../api.js';
import { criarCard, mostrarModoDados, toast, modalExclusaoHtml, escapar } from '../ui.js';

const FILTRO_KEY = 'paolab:filtros'; // preferências da sessão (sessionStorage)

let experimentos = [];
const filtros = JSON.parse(sessionStorage.getItem(FILTRO_KEY)) || {
  busca: '',
  categoria: 'Todos',
  ordem: 'recentes',
  favoritos: false,
};
let idParaExcluir = null;

function salvarFiltros() {
  sessionStorage.setItem(FILTRO_KEY, JSON.stringify(filtros));
}

function renderizar() {
  const termo = filtros.busca.toLowerCase();
  const lista = experimentos.filter(
    (e) =>
      (filtros.categoria === 'Todos' || e.categoria === filtros.categoria) &&
      (!filtros.favoritos || e.favorito) &&
      (e.nome.toLowerCase().includes(termo) || e.observacoes.toLowerCase().includes(termo))
  );

  if (filtros.ordem === 'nota') lista.sort((a, b) => b.avaliacao.geral - a.avaliacao.geral);
  else if (filtros.ordem === 'hidratacao')
    lista.sort((a, b) => b.hidratacao_pct - a.hidratacao_pct);
  else lista.sort((a, b) => b.id - a.id);

  const $grid = $('#gridExperimentos').empty();
  $('#contadorExibindo').text(`Exibindo ${lista.length} de ${experimentos.length} experimentos`);
  $('.contador-total').text(experimentos.length);

  if (!lista.length) {
    $grid.append(`
      <div class="col-12 text-center py-5" id="estadoVazio">
        <span class="material-symbols-outlined text-muted" style="font-size: 4rem">bakery_dining</span>
        <h2 class="font-heading fs-4 fw-bold mt-2">Nenhum experimento encontrado</h2>
        <p class="text-muted font-mono">Ajuste os filtros ou registre uma nova fornada.</p>
        <a href="novo-experimento.html" class="btn btn-pl-primary">Novo Experimento</a>
      </div>`);
    return;
  }
  lista.forEach((exp) => $grid.append(criarCard(exp, true)));
  $grid.children().hide().fadeIn(300);
}

function atualizarControles() {
  $('#inputBusca').val(filtros.busca);
  $('#selectOrdem').val(filtros.ordem);
  $('.chip-categoria').each(function () {
    const ativo = $(this).data('categoria') === filtros.categoria;
    $(this)
      .toggleClass('btn-pl-primary text-white', ativo)
      .toggleClass('btn-outline-secondary', !ativo);
  });
  $('#btnFavoritos').toggleClass('active', filtros.favoritos);
}

async function carregar() {
  try {
    experimentos = await listarExperimentos();
    mostrarModoDados();
    renderizar();
  } catch (erro) {
    $('#gridExperimentos').html(
      `<div class="alert alert-danger">Erro ao carregar experimentos: ${escapar(erro.message)}</div>`
    );
  }
}

$(function () {
  $('body').append(modalExclusaoHtml());
  const modal = new window.bootstrap.Modal('#modalExcluir');

  atualizarControles();

  $('#inputBusca').on('input', function () {
    filtros.busca = $(this).val();
    salvarFiltros();
    renderizar();
  });

  $('.chip-categoria').on('click', function () {
    filtros.categoria = $(this).data('categoria');
    salvarFiltros();
    atualizarControles();
    renderizar();
  });

  $('#selectOrdem').on('change', function () {
    filtros.ordem = $(this).val();
    salvarFiltros();
    renderizar();
  });

  $('#btnFavoritos').on('click', function () {
    filtros.favoritos = !filtros.favoritos;
    salvarFiltros();
    atualizarControles();
    renderizar();
  });

  $('#gridExperimentos').on('click', '.btn-excluir', function () {
    idParaExcluir = $(this).data('id');
    const exp = experimentos.find((e) => e.id === idParaExcluir);
    $('#modalExcluirNome').text(exp.nome);
    modal.show();
  });

  $('#gridExperimentos').on('click', '.btn-favorito', async function () {
    const id = $(this).data('id');
    const exp = experimentos.find((e) => e.id === id);
    try {
      await alternarFavorito(id, !exp.favorito);
      exp.favorito = !exp.favorito;
      toast(exp.favorito ? 'Adicionado aos favoritos' : 'Removido dos favoritos');
      renderizar();
    } catch (erro) {
      toast(erro.message, 'danger');
    }
  });

  $('#btnConfirmarExclusao').on('click', async function () {
    try {
      await excluirExperimento(idParaExcluir);
      modal.hide();
      toast('Experimento excluído');
      experimentos = experimentos.filter((e) => e.id !== idParaExcluir);
      renderizar();
    } catch (erro) {
      toast(`Erro ao excluir: ${erro.message}`, 'danger');
    }
  });

  carregar();
});
