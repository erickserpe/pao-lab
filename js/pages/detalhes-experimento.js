import { buscarExperimento, excluirExperimento, listarFarinhas, alternarFavorito } from '../api.js';
import {
  escapar,
  estrelas,
  mediaNotas,
  mostrarModoDados,
  toast,
  modalExclusaoHtml,
} from '../ui.js';

const id = new URLSearchParams(window.location.search).get('id');

function linhaNota(rotulo, nota) {
  return `
    <div class="d-flex justify-content-between align-items-center py-2 border-bottom">
      <span class="fw-semibold">${rotulo}</span>
      <span>${estrelas(nota)} <strong class="font-mono ms-1">${nota}</strong></span>
    </div>`;
}

function renderizar(exp, farinha) {
  const agua = Math.round((exp.farinha_g * exp.hidratacao_pct) / 100);
  const levain = Math.round((exp.farinha_g * exp.levain_pct) / 100);
  const temClima = exp.clima && exp.clima.temperatura !== null;

  document.title = `Pão Lab - ${exp.nome}`;
  $('.ficha-titulo').text(exp.nome);

  $('#detalhe').html(`
    <div class="d-flex flex-column flex-lg-row justify-content-between align-items-lg-end gap-3 mb-4">
      <div>
        <div class="d-flex align-items-center flex-wrap gap-2 mb-2">
          <span class="badge pl-badge pl-badge-category font-mono">${escapar(exp.categoria)}</span>
          <span class="text-muted font-mono small">Ensaio #${String(exp.id).padStart(3, '0')} &bull; ${escapar(exp.data)}</span>
        </div>
        <h1 class="font-heading pl-titulo-pagina fw-bold m-0">${escapar(exp.nome)}</h1>
        <p class="text-muted m-0 mt-1">${escapar(farinha ? farinha.nome : 'Farinha não informada')}</p>
      </div>
      <div class="d-flex gap-2">
        <button type="button" class="btn btn-link p-0 me-2" id="btnFavorito" aria-label="Favoritar">
          <span class="material-symbols-outlined text-danger fs-2 ${exp.favorito ? 'fill-1' : ''}">favorite</span>
        </button>
        <button type="button" class="btn btn-outline-danger d-flex align-items-center gap-1" id="btnExcluir">
          <span class="material-symbols-outlined fs-5">delete</span> Excluir
        </button>
        <a href="novo-experimento.html?id=${exp.id}" class="btn btn-pl-primary d-flex align-items-center gap-1">
          <span class="material-symbols-outlined fs-5">edit</span> Editar
        </a>
      </div>
    </div>

    <div class="row g-3 g-lg-4">
      <div class="col-12 col-lg-7 d-flex flex-column gap-3">
        <section class="card pl-card shadow-sm">
          <div class="card-body">
            <h2 class="font-heading fs-5 fw-bold mb-3">Fórmula &amp; Parâmetros</h2>
            <div class="table-responsive">
              <table class="table table-sm align-middle font-mono mb-0">
                <thead><tr><th>Ingrediente</th><th class="text-end">Quantidade</th><th class="text-end">% Padeiro</th></tr></thead>
                <tbody>
                  <tr><td>Farinha</td><td class="text-end">${exp.farinha_g} g</td><td class="text-end">100%</td></tr>
                  <tr><td>Água</td><td class="text-end">${agua} g</td><td class="text-end">${exp.hidratacao_pct}%</td></tr>
                  <tr><td>Levain</td><td class="text-end">${levain} g</td><td class="text-end">${exp.levain_pct}%</td></tr>
                </tbody>
              </table>
            </div>
            <p class="font-mono small text-muted mt-3 mb-0">Fermentação total: <strong>${exp.fermentacao_horas}h</strong></p>
          </div>
        </section>

        <section class="card pl-card pl-climate-module shadow-sm">
          <div class="card-body">
            <h2 class="font-mono fs-6 fw-bold text-uppercase mb-3">Clima registrado (Open-Meteo)</h2>
            ${
              temClima
                ? `<div class="pl-metricas font-mono">
                    <div class="pl-metrica"><span>Temperatura</span><strong>${exp.clima.temperatura}°C</strong></div>
                    <div class="pl-metrica"><span>Umidade</span><strong>${exp.clima.umidade}%</strong></div>
                    <div class="pl-metrica"><span>Local</span><strong>${escapar(exp.clima.cidade)}</strong></div>
                  </div>`
                : '<p class="text-muted font-mono m-0">Clima não registrado neste ensaio.</p>'
            }
          </div>
        </section>
      </div>

      <div class="col-12 col-lg-5 d-flex flex-column gap-3">
        <section class="card pl-card shadow-sm">
          <div class="card-body">
            <h2 class="font-heading fs-5 fw-bold mb-2">Avaliação Sensorial <span class="badge bg-warning text-dark">${mediaNotas(exp)}</span></h2>
            ${linhaNota('Geral', exp.avaliacao.geral)}
            ${linhaNota('Miolo', exp.avaliacao.miolo)}
            ${linhaNota('Crosta', exp.avaliacao.crosta)}
          </div>
        </section>
        <section class="card pl-card shadow-sm">
          <div class="card-body">
            <h2 class="font-heading fs-5 fw-bold mb-2">Notas de Bancada</h2>
            <p class="font-mono small mb-0">${escapar(exp.observacoes) || '<span class="text-muted">Sem observações.</span>'}</p>
          </div>
        </section>
      </div>
    </div>`);
}

$(async function () {
  $('body').append(modalExclusaoHtml());
  const modal = new window.bootstrap.Modal('#modalExcluir');

  if (!id) {
    $('#detalhe').html(
      '<div class="alert alert-warning">Nenhum experimento selecionado. <a href="laboratorio.html">Voltar ao Laboratório</a></div>'
    );
    return;
  }

  try {
    const [exp, farinhas] = await Promise.all([buscarExperimento(id), listarFarinhas()]);
    mostrarModoDados();
    renderizar(
      exp,
      farinhas.find((f) => f.id === exp.farinhaId)
    );
    if (new URLSearchParams(window.location.search).has('salvo'))
      toast('Experimento salvo com sucesso!');

    $('#detalhe').on('click', '#btnExcluir', () => {
      $('#modalExcluirNome').text(exp.nome);
      modal.show();
    });

    $('#detalhe').on('click', '#btnFavorito', async function () {
      exp.favorito = !exp.favorito;
      await alternarFavorito(exp.id, exp.favorito);
      $(this).find('span').toggleClass('fill-1', exp.favorito);
      toast(exp.favorito ? 'Adicionado aos favoritos' : 'Removido dos favoritos');
    });

    $('#btnConfirmarExclusao').on('click', async () => {
      try {
        await excluirExperimento(exp.id);
        window.location.href = 'laboratorio.html';
      } catch (erro) {
        toast(`Erro ao excluir: ${erro.message}`, 'danger');
      }
    });
  } catch (erro) {
    $('#detalhe').html(
      `<div class="alert alert-danger">Não foi possível carregar o experimento: ${escapar(erro.message)}. <a href="laboratorio.html">Voltar</a></div>`
    );
  }
});
