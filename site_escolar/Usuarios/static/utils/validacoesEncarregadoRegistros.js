import {verificarEmailUsuario, verificarSenhaForteUsuario, verificarTelefoneUsuario, verificarNumMatriculaEstudante, verificarSenhaUsuario} from "../utils/dadosUsuariosRegistros.js";

export function verificarDadosEncarregado(DadosEncarregado){
    const errosEncontrados = {'status': false}
    if(DadosEncarregado['nome'].length === 0){
        errosEncontrados['erroNome'] = "O nome não pode está vazio"
    }
 
     if(DadosEncarregado['tipoRelacao'] === "Selecionar"){
         errosEncontrados['erroTipoRelacao'] = "Selecione o tipo de relação com o estudante"
     }
     
     const erroEncontradoNIF = verificarNIFEncarregado(DadosEncarregado['biEncarregado']);
     if(erroEncontradoNIF != null){
         //console.log(erroEncontradoNIF['biEncarregado'])
         errosEncontrados['erroBI'] = erroEncontradoNIF['biEncarregado'];
     }
 
     const erroEncontradoEmail = verificarEmailUsuario(DadosEncarregado['email'])
     if(erroEncontradoEmail !== null){
         errosEncontrados['erroEmail'] = erroEncontradoEmail['email'];
     }
     
     const erroEncontradoNumTelefone = verificarTelefoneUsuario(DadosEncarregado['telefone']);
     if(erroEncontradoNumTelefone !== null){
         errosEncontrados['erroTelefone'] = erroEncontradoNumTelefone['telefone'];
     }
 
     const erroEncontradoNumMatricula = verificarNumMatriculaEstudante(DadosEncarregado['codigoEstudante']);
     
     if(erroEncontradoNumMatricula !== null){
         errosEncontrados['erroMatricula'] = erroEncontradoNumMatricula['codigoEstudante'];
     }
     
     const erroEncontradoSenha = verificarSenhaUsuario(verificarSenhaForteUsuario(DadosEncarregado['senha']), DadosEncarregado['senha'], DadosEncarregado['confirmarSenha'])
     if(!erroEncontradoSenha){
        errosEncontrados['Senha'] = "erro na senha encontrado";
     }
     
     if(Object.keys(errosEncontrados).length > 1){
         errosEncontrados['status'] = true
     }
     return errosEncontrados
 }


 function verificarNIFEncarregado(NIFEncarregado){

    NIFEncarregado = NIFEncarregado.trim().toUpperCase();
    //console.log(NIFEncarregado.length)
    if(NIFEncarregado.length < 11){
        
        return {'biEncarregado': "O NIF deve ter pelo menos 11 caracteres"};
    }

    const primeiros9 = NIFEncarregado.substring(0, 9);

    if(!/^\d{9}$/.test(primeiros9)){
        return {'biEncarregado': "Os primeiros 9 digitos devem ser números"};
    }
    
    const letras = NIFEncarregado.substring(9, 11);
    if(!/^[A-Z]{2}$/.test(letras)){
        return {'biEncarregado': "As posições 10 e 11 devem ser letras"};
    }

    if(NIFEncarregado.length === 12){
        const digitoVerificador = NIFEncarregado.charAt(11);
        
        if(!/^\d$/.test(digitoVerificador)){
            return {'biEncarregado': "Os ultimos digitos verificadores devem ser números"};
        }
    }

    if(primeiros9 === '000000000'){
        
        return {'biEncarregado': "NIF invalido, "};
    }

    return null;

}



