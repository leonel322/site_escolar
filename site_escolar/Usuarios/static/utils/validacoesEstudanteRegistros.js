import {verificarNumMatriculaEstudante, verificarEmailUsuario, verificarSenhaUsuario, verificarSenhaForteUsuario} from "../utils/dadosUsuariosRegistros.js"

export function verificarDadosEstudante(dadosEstudanteRegistro){

    let errosEncontrados = {'status': false};
    
    const erroEncontradoNumMatricula =  verificarNumMatriculaEstudante(dadosEstudanteRegistro['codigoEstudante']);
    
    if (erroEncontradoNumMatricula !== null) {
        errosEncontrados['erroMatricula'] = erroEncontradoNumMatricula['codigoEstudante'];

    }

    const erroEncontradoEmail = verificarEmailUsuario(dadosEstudanteRegistro['email']);
    if(erroEncontradoEmail !== null){
        errosEncontrados['erroEmail'] = erroEncontradoEmail['email'];
    }

    const erroEncontradoSenha = verificarSenhaUsuario(verificarSenhaForteUsuario(dadosEstudanteRegistro['senha']), dadosEstudanteRegistro['senha'], dadosEstudanteRegistro['confirmarSenha'])
    if(!erroEncontradoSenha){
        errosEncontrados['Senha'] = "A senha possui um erro";
    }
    
    if(Object.keys(errosEncontrados).length > 1){
        errosEncontrados['status'] = true
    }

    
    return errosEncontrados;
}