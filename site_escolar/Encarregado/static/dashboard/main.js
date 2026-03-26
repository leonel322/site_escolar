import {  inportaHistoricoPagamento, inportaNotificacao, inportaDadosEncarregado, inportaDadosEstudante, inportaNotasEstudante, inportaPresencaEstudante } from "../api/api_encarregado.js";
import { exibirHistoricoPagamento, exibirAlunosVinculados, exibirTodasNotificacoes, preencherDadoUnicoEncarregado, preencherDadosEncarregadoEaluno, calcularExibirMediaGeral, frequenciaMedia  } from "../utils_encarregado/mensagens.js";

let DADOS_ENCARREGADO = '';
let DADOS_ESTUDANTE = '';
let NOTAS_ESTUDANTES = '';
let PRESENCA_ESTUDANTE = '';
let NOTIFICACAO = '';
let ID_ESTUDANTE_ATUAL = '';
let HISTORICO_PAGAMENTO = '';

function getParamterByName(nome){
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(nome)
}

async function main(){

    const dadosEncarregado = await inportaDadosEncarregado(getParamterByName('id'));
    
    //console.log(dadosEncarregado['dados_encarregado'])

    if(dadosEncarregado['status'] != 'ok'){
        window.history.back();
    }

    DADOS_ENCARREGADO = dadosEncarregado['dados_encarregado']['id-encarregado'];
    DADOS_ESTUDANTE = await inportaDadosEstudante(dadosEncarregado['dados_encarregado']['id-encarregado']);
    NOTAS_ESTUDANTES = await inportaNotasEstudante(dadosEncarregado['dados_encarregado']['id-encarregado']);
    PRESENCA_ESTUDANTE = await inportaPresencaEstudante(dadosEncarregado['dados_encarregado']['id-encarregado']);
    NOTIFICACAO = await inportaNotificacao(dadosEncarregado['dados_encarregado']['id-encarregado']);
    HISTORICO_PAGAMENTO = await inportaHistoricoPagamento(dadosEncarregado['dados_encarregado']['id-encarregado'])
    let idEstudante = DADOS_ESTUDANTE['dados_estudante']['basico'][0].id_aluno;
    ID_ESTUDANTE_ATUAL = idEstudante
    
    //console.log(HISTORICO_PAGAMENTO);
    //console.log(NOTIFICACAO);
    //console.log(presenca_estudante);
    //console.log(dadosEstudante['dados_estudante']['basico']);
    //console.log(notas_estudante['notas_estudante']);

    preencherDadosEncarregadoEaluno(dadosEncarregado['dados_encarregado']);
    preencherDadoUnicoEncarregado('media-geral', 'média geral (' + DADOS_ESTUDANTE['dados_estudante']['basico'][0].nome + ')');
    preencherDadoUnicoEncarregado('quantidade-notificacao',NOTIFICACAO['notificacao'].length);
    calcularExibirMediaGeral(idEstudante, NOTAS_ESTUDANTES['notas_estudante'], true);
    preencherDadoUnicoEncarregado('frequencia-media-aluno', frequenciaMedia(PRESENCA_ESTUDANTE['presenca_estudante'], idEstudante, 1) + '%');
    exibirTodasNotificacoes(NOTIFICACAO['notificacao'], false, idEstudante, true);
    exibirAlunosVinculados(DADOS_ESTUDANTE, PRESENCA_ESTUDANTE, NOTAS_ESTUDANTES['notas_estudante']);
    exibirHistoricoPagamento(HISTORICO_PAGAMENTO['historico'], true, false, idEstudante);

   lucide.createIcons();
}

document.getElementById('btn-ver-mais-notificacao').addEventListener('click', async function () {
    
    const elementoTagNormal = document.getElementById('div-notificacao-normal');
    elementoTagNormal.innerHTML = '';
    if(elementoTagNormal.className === "text-blue-700 text-sm font-medium hover:underline n"){
        elementoTagNormal.className = "text-blue-700 text-sm font-medium hover:underline s"
        exibirTodasNotificacoes(NOTIFICACAO['notificacao'], false, ID_ESTUDANTE_ATUAL, false)
    }else{
        elementoTagNormal.className = "text-blue-700 text-sm font-medium hover:underline n"
        exibirTodasNotificacoes(NOTIFICACAO['notificacao'], true, ID_ESTUDANTE_ATUAL, false)
    }
    lucide.createIcons();
})

document.getElementById('btn-ver-mais-historico').addEventListener('click', function(e){
    
    const divClicado = document.getElementById('historico-pagamento');

    if(divClicado.className == 'space-y-4 n'){
        divClicado.className = 'space-y-4 s';
        exibirHistoricoPagamento(HISTORICO_PAGAMENTO['historico'], false, true, ID_ESTUDANTE_ATUAL);
    }else{
        divClicado.className = 'space-y-4 n';
        exibirHistoricoPagamento(HISTORICO_PAGAMENTO['historico'], false, false, ID_ESTUDANTE_ATUAL);
    }
    lucide.createIcons();

})


document.getElementById('card-container').addEventListener('click', async function (e) {

    const divClicado = e.target.closest('[data-id]')

    if(!divClicado) return;
    const indiceEstudante = divClicado.dataset.id;
    let idEstudante = DADOS_ESTUDANTE['dados_estudante']['basico'][indiceEstudante].id_aluno;
    ID_ESTUDANTE_ATUAL = idEstudante;
    const elementoTagNormal = document.getElementById('div-notificacao-normal');
    elementoTagNormal.innerHTML = '';
    preencherDadoUnicoEncarregado('media-geral', 'média geral (' + DADOS_ESTUDANTE['dados_estudante']['basico'][indiceEstudante].nome + ')');
    calcularExibirMediaGeral(idEstudante, NOTAS_ESTUDANTES['notas_estudante'], true);
    preencherDadoUnicoEncarregado('frequencia-media-aluno', frequenciaMedia(PRESENCA_ESTUDANTE['presenca_estudante'], idEstudante, 1));
    exibirTodasNotificacoes(NOTIFICACAO['notificacao'], false, idEstudante, true);
    exibirHistoricoPagamento(HISTORICO_PAGAMENTO['historico'], true, false, ID_ESTUDANTE_ATUAL);
    lucide.createIcons();
    

})


main();