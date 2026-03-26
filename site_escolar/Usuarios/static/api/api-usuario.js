const HEADER = {
    'Content-type': 'application/json',
    'X-CSRFToken': getCSRFToken()
} 

export function enviarDadosLoginUsuario(email, senha, tipoUsuario){
    return fetch('/receber-dados-login-usuarios/', {

        method: 'POST',
        headers: {
                'Content-type': 'application/json',
                'X-CSRFToken': getCSRFToken()
      },

      body: JSON.stringify({'email': email, 'senha': senha, 'tipo_usuario': tipoUsuario})
      
    })

    .then(Response => {
        return Response.json()
    })    
}

export function procurarEstudanteRegistro(numMatricula){
    
    return fetch("/procurar-aluno-database-registro/", {
        method: 'POST',
        headers: {
            'Content-type': 'application/json',
            'X-CSRFToken': getCSRFToken()

        },
        
        body: JSON.stringify({'num_matricula': numMatricula})
    })
    
    .then(Response => Response.json())
    
}

export function procurarProfessorRegistro(IDPofessor){

    return fetch("/procurar-professor-database-registro/", {
        method: 'POST',
        headers: {
            'Content-type': 'application/json',
            'X-CSRFToken': getCSRFToken()
        },

        body: JSON.stringify({'id_professor': IDPofessor})
    })

    .then(resposta => resposta.json())
}

export function registrarEstudante(dadosEstudante){

    return fetch('/registrar-estudante/', {
        method: 'POST',
        headers: HEADER,
        body: JSON.stringify(dadosEstudante)
    })

    .then(resposta => resposta.json())
}

export function registrarEncarregado(dadosEncarregado){
    return fetch('/registrar-encarregado/', {
        method: 'POST',
        headers: HEADER,
        body: JSON.stringify(dadosEncarregado)
    })

    .then(resposta => resposta.json())
}
function getCSRFToken(){
    
      return document.querySelector('[name=csrfmiddlewaretoken]').value
    }
