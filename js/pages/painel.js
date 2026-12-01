import { listarExperimentos, alternarFavorito } from '../api.js';
import { CIDADES, cidadeSalva, salvarCidade, buscarClima, avaliarCondicao } from '../clima.js';
import { criarCard, mostrarModoDados, toast, escapar } from '../ui.js';

async function carregarClima() {
  const cidade = cidadeSalva();
  $('#cidadeAtual').text(cidade.nome);
  $('#climaStatus').html(
    '<span class="spinner-border spinner-border-sm"></span> Consultando Open-Meteo...'
  );

  try {
    const clima = await buscarClima(cidade);
    $('#tempAtual').text(clima.temperatura);
    $('#umidAtual').text(clima.umidade);
    const condicao = avaliarCondicao(clima.temperatura);
    $('#climaStatus').attr('class', `fw-medium ${condicao.classe}`).text(condicao.texto);
    $('#climaBadge').text(`Open-Meteo: ${clima.temperatura}°C • ${clima.umidade}% UR`);
  } catch (erro) {
    console.error(erro);
    $('#tempAtual, #umidAtual').text('--');
    $('#climaStatus').attr('class', 'fw-medium text-danger').text('Clima indisponível no momento');
    $('#climaBadge').text('Open-Meteo: indisponível');
  }
}

async function carregarExperimentos() {
  try {
    const experimentos = await listarExperimentos();
    mostrarModoDados();

    // Métricas
    $('#totalExp').text(experimentos.length);
    const media = (campo) =>
      experimentos.length
        ? (
            experimentos.reduce((soma, e) => soma + e.avaliacao[campo], 0) / experimentos.length
          ).toFixed(1)
        : '--';
    $('#notaMedia').text(media('geral'));
    $('#mediaMiolo').text(media('miolo'));
    $('#mediaCrosta').text(media('crosta'));

    // Recentes (últimos 3 cadastrados)
    const $recentes = $('#recentesContainer').empty();
    const recentes = [...experimentos].sort((a, b) => b.id - a.id).slice(0, 3);
    if (!recentes.length) {
      $recentes.html(
        '<p class="text-muted font-mono">Nenhum experimento ainda. Registre a primeira fornada!</p>'
      );
    }
    recentes.forEach((exp) => $recentes.append(criarCard(exp).hide().fadeIn(400)));

    // Favoritos
    const favoritos = experimentos.filter((e) => e.favorito);
    $('#totalFavoritos').text(favoritos.length);
  } catch (erro) {
    console.error(erro);
    $('#recentesContainer').html(
      `<div class="alert alert-danger">Não foi possível carregar os experimentos: ${escapar(erro.message)}</div>`
    );
  }
}

$(function () {
  // Select de cidade (preferência salva no localStorage)
  const $select = $('#selectCidade');
  CIDADES.forEach((c) => $select.append(`<option value="${c.nome}">${c.nome}</option>`));
  $select.val(cidadeSalva().nome).on('change', function () {
    salvarCidade($(this).val());
    carregarClima();
  });

  $('#recentesContainer').on('click', '.btn-favorito', async function () {
    const $icone = $(this).find('span');
    const novoValor = !$icone.hasClass('fill-1');
    try {
      await alternarFavorito($(this).data('id'), novoValor);
      $icone.toggleClass('fill-1', novoValor);
      toast(novoValor ? 'Adicionado aos favoritos' : 'Removido dos favoritos');
      carregarExperimentos();
    } catch (erro) {
      toast(erro.message, 'danger');
    }
  });

  carregarClima();
  carregarExperimentos();
});
