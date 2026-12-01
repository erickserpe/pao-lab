import {
  listarFarinhas,
  buscarExperimento,
  criarExperimento,
  atualizarExperimento,
} from '../api.js';
import { cidadeSalva, buscarClima } from '../clima.js';
import { mostrarModoDados, toast } from '../ui.js';

/* ---------- Expressões regulares de validação ---------- */
const REGEX = {
  // 3 a 60 caracteres: letras (com acento), números, espaço, %, -, ' e .
  nome: /^[A-Za-zÀ-ÿ0-9\s%'.-]{3,60}$/,
  // dd/mm/aaaa
  data: /^(0[1-9]|[12]\d|3[01])\/(0[1-9]|1[0-2])\/(19|20)\d{2}$/,
  // temperatura: -9.9 a 49.9 com até 1 casa decimal
  temperatura: /^-?[0-4]?\d([.,]\d)?$/,
};

const params = new URLSearchParams(window.location.search);
const idEdicao = params.get('id');
let climaAtual = null;

function hoje() {
  return new Date().toLocaleDateString('pt-BR');
}

function dataValida(texto) {
  if (!REGEX.data.test(texto)) return false;
  const [d, m, a] = texto.split('/').map(Number);
  const data = new Date(a, m - 1, d);
  return data.getDate() === d && data <= new Date();
}

/* ---------- Clima ---------- */
async function carregarClima(simularFalha = false) {
  const cidade = cidadeSalva();
  $('#climaCidade').text(cidade.nome);
  $('#climaOk').addClass('d-none');
  $('#climaErro').addClass('d-none');
  $('#climaCarregando').removeClass('d-none');

  try {
    climaAtual = await buscarClima(cidade, simularFalha);
    $('#climaTemp').text(climaAtual.temperatura);
    $('#climaUmid').text(climaAtual.umidade);
    $('#climaOk').removeClass('d-none').hide().fadeIn(300);
    $('#tempManual, #umidManual').prop('required', false);
  } catch (erro) {
    console.error('Falha na Open-Meteo:', erro);
    climaAtual = null;
    $('#climaErro').removeClass('d-none').hide().slideDown(300);
  } finally {
    $('#climaCarregando').addClass('d-none');
  }
}

/* ---------- Farinhas (GET na segunda entidade) ---------- */
async function carregarFarinhas() {
  const farinhas = await listarFarinhas();
  const $select = $('#farinhaBase').empty().append('<option value="">Selecione...</option>');
  farinhas.forEach((f) =>
    $select.append(`<option value="${f.id}">${f.nome} (${f.proteina_pct}% prot.)</option>`)
  );
}

/* ---------- Preencher formulário em modo edição ---------- */
function preencher(exp) {
  $('#nomeExp').val(exp.nome);
  $('#dataExp').val(exp.data).trigger('input');
  $(`input[name="categoria"][value="${exp.categoria}"]`).prop('checked', true);
  $('#farinhaBase').val(exp.farinhaId);
  $('#farinhaG').val(exp.farinha_g);
  $('#fermentacaoH').val(exp.fermentacao_horas);
  $('#hidratacaoRange').val(exp.hidratacao_pct).trigger('input');
  $('#levainPct').val(exp.levain_pct);
  $('#notaGeral').val(exp.avaliacao.geral);
  $('#notaMiolo').val(exp.avaliacao.miolo);
  $('#notaCrosta').val(exp.avaliacao.crosta);
  $('#obs').val(exp.observacoes);
  $('#switchFavorito').prop('checked', exp.favorito);
  if (exp.clima) climaAtual = exp.clima;
}

/* ---------- Validações customizadas (Regex) ---------- */
function validarCampo($campo, valido, mensagem) {
  $campo[0].setCustomValidity(valido ? '' : mensagem);
  $campo.siblings('.invalid-feedback').text(mensagem);
  $campo.closest('.input-group').find('.invalid-feedback').text(mensagem);
}

function validarRegex() {
  const $nome = $('#nomeExp');
  validarCampo(
    $nome,
    REGEX.nome.test($nome.val().trim()),
    'Use de 3 a 60 caracteres (letras, números, espaço, %, - e .).'
  );

  const $data = $('#dataExp');
  validarCampo(
    $data,
    dataValida($data.val()),
    'Informe uma data válida no formato dd/mm/aaaa (não futura).'
  );

  const $temp = $('#tempManual');
  if ($temp.prop('required')) {
    validarCampo($temp, REGEX.temperatura.test($temp.val()), 'Temperatura inválida (ex: 22.5).');
  } else {
    $temp[0].setCustomValidity('');
  }
}

function montarDados() {
  const clima = climaAtual
    ? {
        temperatura: climaAtual.temperatura,
        umidade: climaAtual.umidade,
        cidade: climaAtual.cidade,
      }
    : $('#tempManual').val()
      ? {
          temperatura: Number($('#tempManual').val().replace(',', '.')),
          umidade: Number($('#umidManual').val()),
          cidade: `${cidadeSalva().nome} (manual)`,
        }
      : { temperatura: null, umidade: null, cidade: cidadeSalva().nome };

  return {
    nome: $('#nomeExp').val().trim(),
    categoria: $('input[name="categoria"]:checked').val(),
    data: $('#dataExp').val(),
    farinhaId: Number($('#farinhaBase').val()),
    farinha_g: Number($('#farinhaG').val()),
    hidratacao_pct: Number($('#hidratacaoRange').val()),
    fermentacao_horas: Number($('#fermentacaoH').val()),
    levain_pct: Number($('#levainPct').val()),
    clima,
    avaliacao: {
      geral: Number($('#notaGeral').val()),
      miolo: Number($('#notaMiolo').val()),
      crosta: Number($('#notaCrosta').val()),
    },
    observacoes: $('#obs').val().trim(),
    favorito: $('#switchFavorito').is(':checked'),
  };
}

$(async function () {
  // jQuery Mask Plugin
  $('#dataExp').mask('00/00/0000');

  $('#hidratacaoRange').on('input', function () {
    $('#hidratacaoVal').text(`${$(this).val()}%`);
  });

  $('#btnSimularFalha').on('click', () => carregarClima(true));
  $('#btnTentarClima').on('click', () => carregarClima());
  $('#btnClimaManual').on('click', () => {
    $('#climaManual').removeClass('d-none').hide().slideDown(200);
    $('#tempManual, #umidManual').prop('required', true);
  });

  // Validação em tempo real depois da 1ª tentativa
  $('#formExperimento').on('input change', 'input, select, textarea', function () {
    validarRegex();
  });

  $('#formExperimento').on('submit', async function (evento) {
    evento.preventDefault();
    validarRegex();
    $(this).addClass('was-validated');
    $('#climaManual').addClass('was-validated');

    if (!this.checkValidity()) {
      toast('Corrija os campos destacados antes de salvar.', 'danger');
      $(this).find(':invalid').first().trigger('focus');
      return;
    }

    const $botoes = $(this).find('button[type="submit"]').prop('disabled', true);
    try {
      const dados = montarDados();
      const salvo = idEdicao
        ? await atualizarExperimento(idEdicao, dados)
        : await criarExperimento(dados);
      window.location.href = `detalhes-experimento.html?id=${salvo.id}&salvo=1`;
    } catch (erro) {
      toast(`Erro ao salvar: ${erro.message}`, 'danger');
      $botoes.prop('disabled', false);
    }
  });

  try {
    await carregarFarinhas();
    mostrarModoDados();
    if (idEdicao) {
      $('.titulo-form').text('Editar Experimento');
      $('#btnSalvarTexto').text('Salvar Alterações');
      preencher(await buscarExperimento(idEdicao));
    } else {
      $('#dataExp').val(hoje());
    }
  } catch (erro) {
    toast(`Erro ao carregar dados: ${erro.message}`, 'danger');
  }

  if (!idEdicao) carregarClima();
  else $('#climaSecao').addClass('d-none');
});
