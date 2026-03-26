/**
 * =============================================================
 * presenca/presenca.js — Presença por Disciplina e Tempo
 * =============================================================
 */

// =============================================================
// IMPORTAÇÕES
// =============================================================
import {
    inportaDadosEstudante,
    inportaDadosEncarregado,
    inportaPresencaEstudante,
    inportaNotificacao
} from "../api/api_encarregado.js";

import {
    frequenciaMedia,
    preencherDadoUnicoEncarregado,
    SituacaoPresencaEstudante,
    ultimaDataFalta
} from "../utils_encarregado/mensagens.js";

// =============================================================
// VARIÁVEIS GLOBAIS
// =============================================================

let listaAlunos = [];
let alunoActual = null;
let mesDaTabelaExibido = new Date().getMonth();
let anoDaTabelaExibido = new Date().getFullYear();
let disciplinaFiltroActivo = "";

// =============================================================
// FUNÇÕES UTILITÁRIAS
// =============================================================

function obterParametroDaUrl(nome) {
    return new URLSearchParams(window.location.search).get(nome);
}

function converterDataParaFormatoIso(data) {
    if (!data) return "";
    if (/^\d{4}-\d{2}-\d{2}$/.test(data)) return data;
    const partes = data.split("/");
    if (partes.length === 3) {
        return `${partes[2]}-${partes[1].padStart(2, "0")}-${partes[0].padStart(2, "0")}`;
    }
    return data;
}

function converterDataParaFormatoLegivel(dataIso) {
    if (!dataIso) return "";
    const [ano, mes, dia] = dataIso.split("-");
    return `${dia}/${mes}/${ano}`;
}

function obterNomeDiaSemana(dataIso) {
    const dias = ["Domingo", "Segunda-feira", "Terça-feira", "Quarta-feira", "Quinta-feira", "Sexta-feira", "Sábado"];
    const data = new Date(dataIso + "T00:00:00");
    return dias[data.getDay()];
}

function obterNomeMesEAno(mes, ano) {
    const data = new Date(ano, mes, 1);
    const texto = data.toLocaleDateString("pt-PT", { month: "long", year: "numeric" });
    return texto.charAt(0).toUpperCase() + texto.slice(1);
}

function obterIniciais(nome) {
    if (!nome) return "?";
    return nome.split(" ").map(p => p.charAt(0)).slice(0, 2).join("").toUpperCase();
}

function normalizarStatus(status) {
    const s = (status || "").toLowerCase().trim();
    if (s === "p" || s === "presente") return "presente";
    if (s === "f" || s === "falta") return "falta";
    if (s === "j" || s === "justificada") return "justificada";
    return "presente";
}

// =============================================================
// CARREGAMENTO DE DADOS
// =============================================================

async function carregarTodosOsDados() {
    try {
        const idEncarregado = obterParametroDaUrl("id");
        const respostaEnc = await inportaDadosEncarregado(idEncarregado);
        const idInterno = respostaEnc["dados_encarregado"]["id-encarregado"];

        const respostaAlunos = await inportaDadosEstudante(idInterno);
        const respostaPresencas = await inportaPresencaEstudante(idInterno);
        const respostaNotif = await inportaNotificacao(idInterno);

        preencherDadoUnicoEncarregado("nome-encarregado", respostaEnc["dados_encarregado"]["nome-encarregado"]);
        preencherDadoUnicoEncarregado("quantidade-notificacao", respostaNotif["notificacao"].length);

        const dadosBasicos = respostaAlunos["dados_estudante"]["basico"];
        const dadosPresenca = respostaPresencas["presenca_estudante"];

        console.log(dadosPresenca)
        
        listaAlunos = dadosBasicos.map(aluno => construirObjetoAluno(aluno, dadosPresenca));

        if (listaAlunos.length > 0) {
            selecionarAluno(listaAlunos[0].id);
            
        }

        lucide.createIcons();
    } catch (erro) {
        console.error("Erro aqui:", erro);
    }
}

function construirObjetoAluno(dadosBasicos, dadosPresenca) {
    const id = dadosBasicos["id_aluno"];
    const situacao = SituacaoPresencaEstudante(dadosPresenca, id);
    const percentagem = frequenciaMedia(dadosPresenca, id, 1);
    
    const ultimaFalta = ultimaDataFalta(situacao["datas"]["falta"]);

    const aulas = converterRegistosEmAulas(dadosPresenca, id);
    
    return {
        id: id,
        nome: dadosBasicos["nome"],
        foto: dadosBasicos["foto"] || "",
        classe: dadosBasicos["classe"] + "ª Classe",
        turma: "Turma " + dadosBasicos["turma"],
        metricas: {
            percentagemPresenca: percentagem,
            totalAulasPresente: situacao.presenca,
            totalFaltas: situacao.falta,
            totalJustificadas: situacao.justificada,
            dataUltimaFalta: ultimaFalta.ultimaFalta || "",
            diasDesdeUltimaFalta: ultimaFalta.diasDesdeUltimaFalta || 0
        },
        aulas: aulas
    };
}

function converterRegistosEmAulas(todosRegistos, idAluno) {
    const aulasMap = {};
    const registos = todosRegistos.presenca.filter(r => String(r.id_aluno) === String(idAluno));

    
    registos.forEach(reg => {
        const dataIso = converterDataParaFormatoIso(reg.data);
        const chave = `${dataIso}|${reg.id_disciplina__nome}`;
        if (!aulasMap[chave]) {
            aulasMap[chave] = {
                data: dataIso,
                disciplina: reg.id_disciplina__nome,
                tempos: []
            };
        }

        aulasMap[chave].tempos.push({
            numero: reg.tempo || 1,
            status: normalizarStatus(reg.status)
        });
    });

    const aulasArray = Object.values(aulasMap);
    aulasArray.forEach(aula => {
        aula.tempos.sort((a, b) => a.numero - b.numero);
    });
    aulasArray.sort((a, b) => a.data.localeCompare(b.data));

    return aulasArray;
}

// =============================================================
// SELETOR DE ALUNO
// =============================================================

const seletor = document.getElementById("seletor-aluno-overlay");
const buscaAluno = document.getElementById("busca-aluno");
const listaAlunosUl = document.getElementById("lista-alunos");

function abrirSeletor() {
    seletor.classList.add("aberto");
    preencherListaAlunos(listaAlunos);
    buscaAluno.focus();
}

function fecharSeletor() {
    seletor.classList.remove("aberto");
    buscaAluno.value = "";
}

function preencherListaAlunos(alunos) {
    if (!alunos.length) {
        listaAlunosUl.innerHTML = '<li class="text-center text-gray-400 py-4">Nenhum aluno encontrado</li>';
        return;
    }

    listaAlunosUl.innerHTML = alunos.map(aluno => {
        const selecionado = alunoActual && String(alunoActual.id) === String(aluno.id) ? "selecionado" : "";
        const avatar = aluno.foto
            ? `<img src="${aluno.foto}" alt="${aluno.nome}">`
            : obterIniciais(aluno.nome);

        return `
            <li class="${selecionado}" data-id="${aluno.id}">
                <div class="avatar-lista">${avatar}</div>
                <div>
                    <p class="text-sm font-semibold text-gray-900">${aluno.nome}</p>
                    <p class="text-xs text-gray-400">${aluno.classe} · ${aluno.turma}</p>
                </div>
            </li>
        `;
    }).join("");

    document.querySelectorAll("#lista-alunos li").forEach(li => {
        li.addEventListener("click", () => selecionarAluno(li.dataset.id));
    });
}

function filtrarAlunos() {
    const termo = buscaAluno.value.toLowerCase();
    const filtrados = listaAlunos.filter(a => a.nome.toLowerCase().includes(termo));
    preencherListaAlunos(filtrados);
}

function selecionarAluno(id) {
    alunoActual = listaAlunos.find(a => String(a.id) === String(id)) || null;
    if (!alunoActual) return;

    fecharSeletor();

    document.getElementById("label-aluno-selecionado").textContent = alunoActual.nome;

    const alunoTemAulas = alunoActual.aulas.length > 0;
    if (alunoTemAulas) {
        const ultima = alunoActual.aulas[alunoActual.aulas.length - 1];
        const data = new Date(ultima.data + "T00:00:00");
        mesDaTabelaExibido = data.getMonth();
        anoDaTabelaExibido = data.getFullYear();
    }

    renderizarTudo();
    lucide.createIcons();
}

// =============================================================
// RENDERIZAÇÃO
// =============================================================

function renderizarTudo() {
    if (!alunoActual) return;

    renderizarCabecalho();
    renderizarMetricas();
    renderizarTabelaAulas();
    renderizarAlertas();
    preencherFiltros();
    renderizarHistoricoFaltas();
}

function renderizarCabecalho() {
    const avatarDiv = document.getElementById("avatar-aluno");
    const nomeSpan = document.getElementById("nome-aluno");
    const turmaSpan = document.getElementById("info-turma-aluno");

    if (alunoActual.foto) {
        avatarDiv.innerHTML = `<img src="${alunoActual.foto}" class="w-full h-full rounded-full object-cover">`;
    } else {
        avatarDiv.textContent = obterIniciais(alunoActual.nome);
        avatarDiv.classList.add("flex", "items-center", "justify-center");
    }

    nomeSpan.textContent = alunoActual.nome;
    turmaSpan.textContent = `${alunoActual.classe} - ${alunoActual.turma}`;

    const percentagem = alunoActual.metricas.percentagemPresenca || 0;
    let cor, classeTexto;
    if (percentagem >= 90) { cor = "#22c55e"; classeTexto = "text-green-600"; }
    else if (percentagem >= 75) { cor = "#eab308"; classeTexto = "text-yellow-600"; }
    else { cor = "#ef4444"; classeTexto = "text-red-600"; }

    const circulo = document.getElementById("circulo-taxa");
    if (circulo) {
        circulo.setAttribute("stroke-dasharray", `${percentagem}, 100`);
        circulo.setAttribute("stroke", cor);
    }
    const textoPercent = document.getElementById("taxa-presenca-texto");
    if (textoPercent) {
        textoPercent.textContent = `${percentagem}%`;
        textoPercent.className = `absolute inset-0 flex items-center justify-center text-sm font-bold ${classeTexto}`;
    }
}

function renderizarMetricas() {
    document.getElementById("metrica-presencas").textContent = alunoActual.metricas.totalAulasPresente;
    document.getElementById("metrica-faltas").textContent = alunoActual.metricas.totalFaltas;
    document.getElementById("metrica-justificadas").textContent = alunoActual.metricas.totalJustificadas;

    const dataUltima = alunoActual.metricas.dataUltimaFalta;
    
    if (dataUltima) {
        document.getElementById("metrica-ultima-falta").textContent = dataUltima;
        document.getElementById("metrica-ultima-falta-relativa").textContent = 'Há ' + alunoActual.metricas.diasDesdeUltimaFalta + ' Dias';
    } else {
        document.getElementById("metrica-ultima-falta").textContent = "Nenhuma";
        document.getElementById("metrica-ultima-falta-relativa").textContent = "Sem faltas";
    }
}

function atualizarLabelMes() {
    document.getElementById("label-mes-ano").textContent = obterNomeMesEAno(mesDaTabelaExibido, anoDaTabelaExibido);
}

function navegarMes(direcao) {
    mesDaTabelaExibido += direcao;
    if (mesDaTabelaExibido > 11) { mesDaTabelaExibido = 0; anoDaTabelaExibido++; }
    if (mesDaTabelaExibido < 0) { mesDaTabelaExibido = 11; anoDaTabelaExibido--; }
    renderizarTabelaAulas();
}

function renderizarTabelaAulas() {
    atualizarLabelMes();

    const corpo = document.getElementById("tabela-aulas-corpo");
    if (!alunoActual) {
        corpo.innerHTML = '<tr><td colspan="4" class="text-center py-10 text-gray-400">Selecione um aluno</td></tr>';
        return;
    }

    const aulasMes = alunoActual.aulas.filter(aula => {
        const data = new Date(aula.data + "T00:00:00");
        return data.getMonth() === mesDaTabelaExibido && data.getFullYear() === anoDaTabelaExibido;
    });

    if (aulasMes.length === 0) {
        corpo.innerHTML = '<tr><td colspan="4" class="text-center py-10 text-gray-400">Sem aulas neste mês</td></tr>';
        return;
    }

    const aulasFiltradas = disciplinaFiltroActivo
        ? aulasMes.filter(a => a.disciplina === disciplinaFiltroActivo)
        : aulasMes;

    corpo.innerHTML = aulasFiltradas.map(aula => `
        <tr>
            <td class="col-data">${converterDataParaFormatoLegivel(aula.data)}</td>
            <td class="col-dia">${obterNomeDiaSemana(aula.data)}</td>
            <td class="font-medium text-gray-700">${aula.disciplina}</td>
            <td>${aula.tempos.map(t => `
                <span class="tempo-badge ${t.status}">
                    <span class="dot"></span>
                    ${t.numero}º ${t.status === "presente" ? "Presente" : t.status === "falta" ? "Falta" : "Justificada"}
                </span>
            `).join("")}</td>
        </tr>
    `).join("");
}

function renderizarAlertas() {
    const container = document.getElementById("container-alertas");
    if (!alunoActual) {
        container.innerHTML = '<p class="text-sm text-gray-400">Selecione um aluno</p>';
        return;
    }

    const faltasPorDisciplina = {};
    alunoActual.aulas.forEach(aula => {
        aula.tempos.forEach(tempo => {
            if (tempo.status === "falta") {
                faltasPorDisciplina[aula.disciplina] = (faltasPorDisciplina[aula.disciplina] || 0) + 1;
            }
        });
    });

    const alertas = [];
    Object.entries(faltasPorDisciplina).forEach(([disc, total]) => {
        if (total >= 3) {
            alertas.push({ tipo: "vermelho", icone: "alert-triangle", mensagem: `<strong>${total} faltas</strong> em ${disc} — risco de reprovação.` });
        } else {
            alertas.push({ tipo: "amarelo", icone: "info", mensagem: `<strong>${total} falta${total > 1 ? "s" : ""}</strong> em ${disc}.` });
        }
    });

    if (alertas.length === 0) {
        container.innerHTML = `<div class="flex items-center gap-2 text-green-600 text-sm"><i data-lucide="check-circle" class="w-4 h-4"></i> Assiduidade exemplar</div>`;
    } else {
        const cores = { vermelho: "bg-red-50 border-red-200 text-red-700", amarelo: "bg-yellow-50 border-yellow-200 text-yellow-700", azul: "bg-blue-50 border-blue-200 text-blue-700" };
        container.innerHTML = alertas.map(a => `
            <div class="flex gap-3 p-3 rounded-lg border ${cores[a.tipo] || cores.azul}">
                <i data-lucide="${a.icone}" class="w-4 h-4 mt-0.5"></i>
                <p class="text-xs">${a.mensagem}</p>
            </div>
        `).join("");
    }
    lucide.createIcons();
}

function preencherFiltros() {
    const disciplinas = [...new Set(alunoActual.aulas.map(a => a.disciplina))].sort();
    const container = document.getElementById("filtro-disciplinas-container");
    const historicoSelect = document.getElementById("filtro-historico-disciplina");

    container.innerHTML = `<button data-disciplina="" class="filtro-btn ativo">Todas</button>` +
        disciplinas.map(d => `<button data-disciplina="${d}" class="filtro-btn">${d}</button>`).join("");

    historicoSelect.innerHTML = '<option value="">Todas as Disciplinas</option>' +
        disciplinas.map(d => `<option value="${d}">${d}</option>`).join("");

    document.querySelectorAll("#filtro-disciplinas-container .filtro-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll("#filtro-disciplinas-container .filtro-btn").forEach(b => b.classList.remove("ativo"));
            btn.classList.add("ativo");
            disciplinaFiltroActivo = btn.dataset.disciplina || "";
            renderizarTabelaAulas();
        });
    });
}

function renderizarHistoricoFaltas() {
    const corpo = document.getElementById("historico-tbody");
    const disciplinaSelecionada = document.getElementById("filtro-historico-disciplina").value;

    if (!alunoActual) {
        corpo.innerHTML = '<tr><td colspan="5" class="text-center py-10 text-gray-400">Selecione um aluno</td></tr>';
        return;
    }

    const faltas = [];
    alunoActual.aulas.forEach(aula => {
        if (disciplinaSelecionada && aula.disciplina !== disciplinaSelecionada) return;
        aula.tempos.forEach(tempo => {
            if (tempo.status !== "presente") {
                faltas.push({
                    data: aula.data,
                    disciplina: aula.disciplina,
                    tempo: tempo.numero,
                    status: tempo.status
                });
            }
        });
    });

    faltas.sort((a, b) => b.data.localeCompare(a.data));

    if (faltas.length === 0) {
        corpo.innerHTML = '<tr><td colspan="5" class="text-center py-10 text-gray-400">Sem faltas registadas</td></tr>';
        return;
    }
    const bloquearDados = true
    console.log(faltas)
    corpo.innerHTML = faltas.map(f => {
        const statusClass = f.status === "falta" ? "bg-red-100 text-red-700" : "bg-yellow-100 text-yellow-700";
        const statusText = f.status === "falta" ? "Falta" : "Justificada";
        const botao = f.status === "falta"
            
            ? `<button onclick="abrirModalJustificacao('${converterDataParaFormatoLegivel(f.data)}', '${f.disciplina}', ${bloquearDados})" class="text-xs text-[#1e40af] hover:underline">Justificar</button>`
            : `<span class="text-xs text-gray-400">Abonada</span>`;
        return `
            <tr>
                <td class="px-6 py-4 text-sm">${converterDataParaFormatoLegivel(f.data)}</td>
                <td class="px-6 py-4 text-sm">${f.disciplina}</td>
                <td class="px-6 py-4 text-sm text-center">${f.tempo}º Tempo</td>
                <td class="px-6 py-4 text-center"><span class="inline-flex px-2.5 py-1 rounded-full text-xs font-semibold ${statusClass}">${statusText}</span></td>
                <td class="px-6 py-4 text-right">${botao}</td>
            </tr>
        `;
    }).join("");
}

// =============================================================
// MODAL DE JUSTIFICAÇÃO
// =============================================================

function abrirModalJustificacao(data, disciplina, bloquearDados) {

    preencherSelectDisciplinas();
    const modal = document.getElementById("justifyModal");
    const dateInput = document.getElementById("justifyDate");
    const disciplinaSelect = document.getElementById("justifyDisciplina");

    console.log(bloquearDados)
    if(bloquearDados){
        dateInput.readOnly = true;
        disciplinaSelect.disabled = true
    }else{
        dateInput.readOnly = false
        disciplinaSelect.disabled = false
    }
    if (data) dateInput.value = converterDataParaFormatoIso(data);
    else dateInput.value = "";

    
    
    console.log(disciplinaSelect)
    console.log(disciplina)
    
    if (disciplina) disciplinaSelect.value = disciplina;
    else disciplinaSelect.value = "";

    modal.classList.remove("hidden");
    lucide.createIcons();
}

function preencherSelectDisciplinas() {
    const select = document.getElementById("justifyDisciplina");
    if (!alunoActual) return;
    const disciplinas = [...new Set(alunoActual.aulas.map(a => a.disciplina))].sort();
    select.innerHTML = '<option value="">Selecione</option>' +
        disciplinas.map(d => `<option value=${d}>${d}</option>`).join("");
}

function fecharModalJustificacao() {
    document.getElementById("justifyModal").classList.add("hidden");
}

function enviarJustificacao() {
    const botao = document.querySelector("#justifyModal button.bg-\\[\\#1e40af\\]");
    if (!botao) return;
    const original = botao.innerText;
    botao.innerText = "Enviando...";
    botao.disabled = true;

    setTimeout(() => {
        botao.innerText = original;
        botao.disabled = false;
        fecharModalJustificacao();
        alert("Justificativa enviada para análise da escola!");
    }, 1400);
}

// =============================================================
// EVENT LISTENERS E INICIALIZAÇÃO
// =============================================================

document.getElementById("btn-selecionar-aluno").addEventListener("click", abrirSeletor);
document.getElementById("fechar-seletor").addEventListener("click", fecharSeletor);
seletor.addEventListener("click", (e) => { if (e.target === seletor) fecharSeletor(); });
buscaAluno.addEventListener("input", filtrarAlunos);
document.getElementById("btn-mes-anterior").addEventListener("click", () => navegarMes(-1));
document.getElementById("btn-mes-proximo").addEventListener("click", () => navegarMes(1));
document.getElementById("btn-justificar-falta").addEventListener("click", () => abrirModalJustificacao());
document.getElementById("filtro-historico-disciplina").addEventListener("change", () => renderizarHistoricoFaltas());

window.abrirModalJustificacao = abrirModalJustificacao;
window.fecharModalJustificacao = fecharModalJustificacao;
window.enviarJustificacao = enviarJustificacao;

document.addEventListener("DOMContentLoaded", () => {
    atualizarLabelMes();
    carregarTodosOsDados();
    lucide.createIcons();
});
