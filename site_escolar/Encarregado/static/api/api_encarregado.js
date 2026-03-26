const HEADER = {
    'Content-type': 'application/json',
    'X-CSRFToken': getCSRFToken()
} 

export function enviarNovosDados(dadosEncarregado){

    return fetch ('/Encarregado/novos-dados-encarregado/', {
        method: 'POST',
        headers: HEADER,
        body: JSON.stringify(dadosEncarregado),
    })

    .then(resposta => resposta.json())
}

export function inportaDadosEncarregado(emailEncarregado){
    return fetch('/Encarregado/inporta-dados-encarregado/', {
        method: 'POST', 
        headers: HEADER,
        body: JSON.stringify({'email_encarregado': emailEncarregado})

    })

    .then(resposta => resposta.json())
}

export function inportaDadosEstudante(idEncarregado){
    return fetch('/Encarregado/inporta-dados-estudante/', {
        method: 'POST',
        headers: HEADER,
        body: JSON.stringify({'id-encarregado': idEncarregado})
    })

    .then(resposta => resposta.json())
}

export function inportaNotasEstudante(dadosEstudante){

    return fetch('/Encarregado/inporta-notas-estudante/', {
        method: 'POST',
        headers: HEADER,
        body: JSON.stringify(dadosEstudante)
    })
    .then(resposta => resposta.json())
}

export function inportaPresencaEstudante(idEstudante){

    return fetch('/Encarregado/inportar-presencas-estudante/', {
        method: 'POST',
        headers: HEADER,
        body: JSON.stringify(idEstudante)
    })

    .then(resposta => resposta.json())
}

export function inportaNotificacao(idEncarregado){
    return fetch('/Encarregado/inporta-notificacao/', {
        method: 'POST',
        headers: HEADER,
        body: JSON.stringify(idEncarregado)
    })

    .then(resposta => resposta.json())
}

export function inportaHistoricoPagamento(idEncarregado){
    return fetch('/Encarregado/inporta-historico/', {

        method: 'POST',
        headers: HEADER,
        body: JSON.stringify(idEncarregado)
    })

    .then(Resposta => Resposta.json())
}

function getCSRFToken(){
    
      return document.querySelector('[name=csrfmiddlewaretoken]').value
    }
