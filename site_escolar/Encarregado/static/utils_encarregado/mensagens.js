export function preencherDadosEncarregadoEaluno(listaCampoId){

    for(const campoId in listaCampoId){
       // console.log(campoId)
        const elementoTag = document.getElementById(campoId)
        if(elementoTag){
            elementoTag.textContent = listaCampoId[campoId]
        }

    }
}

export function preencherDadoUnicoEncarregado(campoId, dadoEncarregado){

    const elementoTag = document.getElementById(campoId)
    if (elementoTag){
        elementoTag.textContent = dadoEncarregado
    }
}

// dashboard.js
export function renderizarCard(nomeEstudante, frequencia, mediaNotas, statusConta, classe, indiceEstudante) {
    return `
        <div data-id="${indiceEstudante}" class="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div class="flex justify-between items-start mb-2">
                <div>
                    <h3 class="text-lg font-bold text-gray-900">${nomeEstudante}</h3>
                    <p class="text-gray-500 text-sm">${classe}ª classe</p>
                    <p class="" "></p>
                </div>
                <span class="bg-green-50 text-green-700 text-xs font-semibold px-3 py-1 rounded-full">${statusConta}</span>
            </div>
            <div class="mt-6 flex justify-between items-end">
                <div>
                    <p class="text-xs text-gray-400 uppercase font-semibold">Média</p>
                    <p class="text-xl font-bold text-gray-900">${mediaNotas}</p>
                </div>
                <div class="text-right">
                    <p class="text-xs text-gray-400 uppercase font-semibold">Presença</p>
                    <p class="text-xl font-bold text-gray-900">${frequencia}</p>
                </div>
            </div>
        </div>
    `;
}

export function renderizarCardNotificacoes(notificacoes, verTodos){
    
    let maxNotificacoes = 3;
    let novasNotificacoes = false;
    const elementoTagNormal = document.getElementById('div-notificacao-normal');
    
    for(let indice = (notificacoes.length - 1); indice >= 0; indice-- ){
        
        const statusNotificacao = notificacoes[indice]['status']
        if(elementoTagNormal.children.length === maxNotificacoes && !verTodos){
            return
        }
        if(notificacoes[indice]['mensagem_lida'] === 'S' && !verTodos) continue;
        if(statusNotificacao === 'normal'){
            elementoTagNormal.innerHTML += `
                            <div class="bg-blue-50 border border-blue-100 rounded-lg p-4 flex items-start">
                            <div class="bg-white p-2 rounded-md shadow-sm mr-4">
                                <i data-lucide="calendar" class="w-5 h-5 text-blue-600"></i>
                            </div>
                            <div>
                                <p class="text-xs text-gray-500 mb-1">${notificacoes[indice]['nome']}</p>
                                <p class="text-sm font-medium text-gray-900">${notificacoes[indice]['mensagem']}</p>
                            </div>
                        </div>
                         `
        }else if(statusNotificacao === 'aviso'){
            elementoTagNormal.innerHTML +=  `<div data-lida="N" class="bg-orange-50 border border-orange-100 rounded-lg p-4 flex items-start ">
                            <div class="bg-white p-2 rounded-md shadow-sm mr-4 ">
                                <i data-lucide="alert-triangle" class="w-5 h-5 text-orange-500"></i>
                            </div>
                                <div>
                                    <p class="text-xs text-gray-500 mb-1">${notificacoes[indice]['nome']}</p>
                                    <p class="text-sm font-medium text-gray-900">${notificacoes[indice]['mensagem']}</p>
                                </div>
                        </div>
                         `
        }

    }

}


function renderizarCardHistoricoPagamento(historico, verTodos){

    const tamanhoHistorico = (historico.length - 1);
    const maxHistorico = 3;
    const elementoDivHistorico = document.getElementById('historico-pagamento');

    elementoDivHistorico.innerHTML = '';
    for(let indice = tamanhoHistorico; indice >= 0; indice--){

        if(elementoDivHistorico.children.length === maxHistorico && !verTodos){
            return
        }
        if(historico[indice]['status'] === 'pago'){
            elementoDivHistorico.innerHTML += `<div class="bg-gray-50 rounded-lg p-4 flex justify-between items-center">
                            <div>
                                <h4 class="text-sm font-semibold text-gray-900">${historico[indice]['mensagem']}</h4>
                                <p class="text-xs text-gray-500 mt-1">${historico[indice]['nome']} • ${historico[indice]['data']}</p>
                            </div>
                            <div class="text-right">
                                <p class="text-sm font-bold text-gray-900">22.000,00 Kz</p>
                                <span class="bg-green-100 text-green-700 text-xs px-2 py-0.5 rounded mt-1 inline-block">${historico[indice]['status']}</span>
                            </div>
                        </div>`;
        }
        else if(historico[indice]['status'] === 'pendente'){
            elementoDivHistorico.innerHTML += `<div class="bg-gray-50 rounded-lg p-4 flex justify-between items-center">
                            <div>
                                <h4 class="text-sm font-semibold text-gray-900">${historico[indice]['mensagem']}</h4>
                                <p class="text-xs text-gray-500 mt-1">${historico[indice]['nome']} • ${historico[indice]['data']}</p>
                            </div>
                            <div class="text-right">
                                <p class="text-sm font-bold text-gray-900">12.000,00 Kz</p>
                                <span class="bg-orange-100 text-orange-700 text-xs px-2 py-0.5 rounded mt-1 inline-block">${historico[indice]['status']}</span>
                            </div>
                        </div>`
        }
    }

}

export function calcularExibirMediaGeral(id_estudante, dados_notas_estudantes, atualizar){
    
    //console.log(dados_notas_estudantes)
    let mediaGeral = 0;
    let subtracao = 0;
    let somaNotas = 0;
    for(const indice in dados_notas_estudantes['notas']){
        
        if(dados_notas_estudantes['notas'][indice]['id_aluno'] === id_estudante){
            //console.log(dados_notas_estudantes['notas'][indice])
            let nota_trimestre = parseFloat(dados_notas_estudantes['notas'][indice]['nota_Trimestre']);
            let nota_professor = parseFloat(dados_notas_estudantes['notas'][indice]['nota_professor']);
            let nota_avaliacao = parseFloat(dados_notas_estudantes['notas'][indice]['nota_avaliacao']);
            
            somaNotas += (nota_trimestre + nota_avaliacao + nota_professor);
            
            subtracao += 1
           
        }
        
    }
    mediaGeral = somaNotas / (3 * subtracao)
    
    if(atualizar)
        document.getElementById('numero-media-geral').textContent = mediaGeral.toFixed(1);
    return mediaGeral.toFixed(1);

}

export function frequenciaMedia(presenca_estudante, idEstudante, trimestreAtual){

    let quantidadeAula = 0
    let quantidadePresenca = 0

    for (const presenca in presenca_estudante['presenca']){
        const presencasAluno =  presenca_estudante['presenca'][presenca]['id_aluno'];
        const trimestreFalta = presenca_estudante['presenca'][presenca]['id_trimestre'];
        const statusPresenca = presenca_estudante['presenca'][presenca]['status'];

        if ( presencasAluno === idEstudante && trimestreFalta === trimestreAtual){
            quantidadeAula++
            if(statusPresenca === 'P'){
                quantidadePresenca++
            }
        }
    }



    let frequencia = (quantidadePresenca / quantidadeAula) * 100
    frequencia = frequencia.toFixed(1)

    return frequencia
}

export function SituacaoPresencaEstudante(presencaEstudante, idEstudante){
    
    let quantidadeAUlasAssistidas = 0;
    let quantidadeAulasFaltadas = 0;
    let quantidadeFaltasJustificadas = 0;
    let datas = {};
    datas['presenca'] = [];
    datas['falta'] = [];
    datas['justificativa'] = [];
    for(const indice in presencaEstudante['presenca']){
        if(presencaEstudante['presenca'][indice]['id_aluno'] === idEstudante){
            
            if(presencaEstudante['presenca'][indice]['status'] === 'P'){
                quantidadeAUlasAssistidas++;
                datas.presenca.push(presencaEstudante['presenca'][indice]['data']);

            }else if(presencaEstudante['presenca'][indice]['status'] === 'F'){
                quantidadeAulasFaltadas++
                datas.falta.push(presencaEstudante['presenca'][indice]['data']);
            }else if(presencaEstudante['presenca'][indice]['status'] === 'J'){
                quantidadeFaltasJustificadas++
                datas.justificativa.push(presencaEstudante['presenca'][indice]['data']);
            }
        }
        
    }

    return {
        'presenca': quantidadeAUlasAssistidas,
        'falta': quantidadeAulasFaltadas,
        'justificada': quantidadeFaltasJustificadas,
        'datas': datas,
    }
}

export function exibirTodasNotificacoes(notificacoes, verTodos, id_estudante, atualizar){

    let quantidadeAluno = 0;

    
    for(const indice in notificacoes){
        if(notificacoes[indice]['id_aluno'] === id_estudante && notificacoes[indice]['mensagem_lida'] === 'N' && notificacoes[indice]['status'] != 'normal'){
            quantidadeAluno++
        }
        
    }

    if(atualizar){
        preencherDadoUnicoEncarregado('quantidade-alertas' , quantidadeAluno)
    }
        
    renderizarCardNotificacoes(notificacoes, verTodos)
    
}

export function exibirAlunosVinculados(dadosEstudantes, presenca_Estudante, dados_notas_Estudante){

    const elementoTag = document.getElementById('card-container')

    for(let indice in dadosEstudantes['dados_estudante']['basico']){
        const idEstudante = dadosEstudantes['dados_estudante']['basico'][indice]['id_aluno'];
        const nomeEstudante = dadosEstudantes['dados_estudante']['basico'][indice]['nome']
        const frequencia = frequenciaMedia(presenca_Estudante['presenca_estudante'],idEstudante, 1);
        const mediaNotas = calcularExibirMediaGeral(idEstudante, dados_notas_Estudante, false)
        const statusConta = dadosEstudantes['dados_estudante']['basico'][indice]['status']
        const classe = dadosEstudantes['dados_estudante']['basico'][indice]['classe']
        elementoTag.innerHTML += renderizarCard(nomeEstudante, frequencia, mediaNotas, statusConta, classe, indice)
    }
}

export function exibirHistoricoPagamento(historicoPagamento, atualizar, verTodos, idEstudante){

    let qunatidadePagamentoPendente = 0;

    for(const indice in historicoPagamento){
        console.log('idEstudante atual: ' + idEstudante)
        console.log(historicoPagamento[indice]['id_aluno'])
        if(historicoPagamento[indice]['status'] === 'pendente' && historicoPagamento[indice]['id_aluno'] === idEstudante){
            qunatidadePagamentoPendente++
        }
    }
    if(atualizar){
        preencherDadoUnicoEncarregado('quantidade-pagamentos', qunatidadePagamentoPendente);
    }

    renderizarCardHistoricoPagamento(historicoPagamento, verTodos);
    
}

export function ultimaDataFalta(datasFalta){
    let dataHoje = new Date();
    dataHoje = dataHoje.toISOString().split("T")[0];
   
    try{
        let ultimaFalta = new Date(Math.max(...datasFalta.map(
                d => new Date(d))));
        let dataFormata = ultimaFalta.toISOString().split("T")[0];
        let data1 = new Date(dataFormata);
        let data2 = new Date(dataHoje);
        let diasDesdeUltimaFalta = Math.floor((data2 - data1) / (1000 * 60 * 60 * 24));
        dataFormata = dataFormata.substring(0,4) + '/' + dataFormata.substring(5,7) + '/' + dataFormata.substring(8,10)
        
        return {
        'ultimaFalta': dataFormata,
        'diasDesdeUltimaFalta': diasDesdeUltimaFalta,
    }
    }catch(erro){
        let dataFormata = 0;
        let diasDesdeUltimaFalta = 0; 
        return {
        'ultimaFalta': dataFormata,
        'diasDesdeUltimaFalta': diasDesdeUltimaFalta,
    }
    }
    
}

export function dataCalendario(data){

    let dataHoje = new Date()
    let dataFormatada = dataHoje.toISOString().split("T")[0];
    let anoAtual = dataFormatada.substring(0,4);
    let mesAtual = dataFormatada.substring(5,7); 
    let nomeMes = dataHoje.toLocaleDateString('pt-BR', {month: 'long'});
    let dias = [];
    let primeiroDia = new Date(anoAtual, mesAtual - 1, 1)
    let diaSemana = primeiroDia.getDay();
    let diaMes = new Date(anoAtual, mesAtual, 0).getDate()

    
    //dias de aula faltados
    /*for(const indice in data['falta']){
        let mesFalta = data['falta'][indice].substring(5,7);
        if(mesFalta === mesAtual){
            dias.push({'dia': data['falta'][indice].substring(8,10), 'status': 'falta'})
        }
    }
    //dias de aula presente
    for(const indice in data['presenca']){
        let mesFalta = data['presenca'][indice].substring(5,7);
        if(mesFalta === mesAtual){
            dias.push({'dia': data['presenca'][indice].substring(8,10), 'status': 'presente'})
        }
    }
    //dias de aula justificadas
    for(const indice in data['justificativa']){
        let mesFalta = data['justificativa'][indice].substring(5,7);
        if(mesFalta === mesAtual){
            dias.push({'dia': data['justificativa'][indice].substring(8,10), 'status': 'justificada'})
        }
    }*/

    for(let dia = 1; dia <= diaMes; dia++){
        dias.push({'dia': dia, 'status': 'neutro'});
    }

    for(const indice in data['justificativa']){
        let mesDiaJustificativa = data['justificativa'][indice].substring(5,7);
        let diaOcorrido = parseInt(data['justificativa'][indice].substring(8,10));
        if(mesDiaJustificativa === mesAtual){
            dias[diaOcorrido - 1] = {'dia': diaOcorrido, 'status': 'justificada'} 
        }
    }

    for(const indice in data['presenca']){
        let mesDiaJustificativa = data['presenca'][indice].substring(5,7);
        let diaOcorrido = parseInt(data['presenca'][indice].substring(8,10));
        if(mesDiaJustificativa === mesAtual){
            dias[diaOcorrido - 1] = {'dia': diaOcorrido, 'status': 'presente'}; 
        }
    }

    for(const indice in data['falta']){
        let mesDiaJustificativa = data['falta'][indice].substring(5,7);
        let diaOcorrido = parseInt(data['falta'][indice].substring(8,10));
        if(mesDiaJustificativa === mesAtual){
            dias[diaOcorrido - 1] = {'dia': diaOcorrido, 'status': 'falta'} 
        }
    }
    dias.sort((a, b) => a.dia - b.dia);

    return {
        mes: nomeMes,
        ano: anoAtual,
        'dias': dias,
        diaSemanaInicio: diaSemana,
    }
}

export function historicoFaltasCompleto(presenca){
    console.log(presenca)

    let historico = {};
    let listaHistorico = [];


    for(const indice in presenca['presenca']){
        if(presenca['presenca'][indice]['status'] === 'F'){
            
            listaHistorico.push({
                'data': presenca['presenca'][indice]['data'],
                'disciplina': presenca['presenca'][indice]['id_disciplina__nome'],
                'status': 'falta',
                'motivo': 'não justificada',
                'podeJustificar': true,
            })

        }if(presenca['presenca'][indice]['status'] === 'J'){
            
            listaHistorico.push({
                'data': presenca['presenca'][indice]['data'],
                'disciplina': presenca['presenca'][indice]['id_disciplina__nome'],
                'status': 'justificada',
                'motivo': presenca['presenca'][indice]['motivo'],
                'podeJustificar': false,
            })

        }
    }
    return listaHistorico
}