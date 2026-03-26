import { verificarEmailUsuario, verificarSenhaUsuario, verificarSenhaForteUsuario} from "../utils/dadosUsuariosRegistros.js";
export function verificarDadosProfessor(dadosProfessorRegistro){

    const errosEncontrados = {'status': false};
    if(dadosProfessorRegistro['nomeProfessor'].length === 0 ){
        errosEncontrados['erroNome'] = "Digite o seu nome";
    }
    const erroEncontradoEmail = verificarEmailUsuario(dadosProfessorRegistro['email']);
    if(erroEncontradoEmail !== null){
        errosEncontrados['erroEmail'] = erroEncontradoEmail['email'];
    }

    const erroConfirmarSenha = verificarSenhaUsuario(verificarSenhaForteUsuario(dadosProfessorRegistro['senha']),dadosProfessorRegistro['senha'], dadosProfessorRegistro['confirmarSenha']);
    if(!erroConfirmarSenha){
        errosEncontrados['Senha'] = "a senha possui um erro";
    }
    const erroIDProfessor = verificarNumeroProfessor(dadosProfessorRegistro['numeroFuncionario']);
    if(erroIDProfessor !== null){
        errosEncontrados['erroNumeroFuncionario'] = erroIDProfessor['numero-funcionario'];
    }
    if(Object.keys(errosEncontrados).length > 1){
        errosEncontrados['status'] = true;
    }

    return errosEncontrados;
}


export function verificarNumeroProfessor(IDPofessor){

    IDPofessor = IDPofessor.toString().trim().toUpperCase()

    if(IDPofessor.length === 0){
        return {'numero-funcionario': "Digite o numero do professor"};
    }
    if(/[A-Z]/.test(IDPofessor)){
        return {'numero-funcionario': "o numero do professor não pode conter letras"};
    }

    return null;


}