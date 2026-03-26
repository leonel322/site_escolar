import {verificarEmailUsuario} from "../utils/dadosUsuariosRegistros.js"
import { enviarDadosLoginUsuario } from "../api/api-usuario.js"
const mapemantoCamposUsuarios = {
                                  'encarregado':{
                                                  'erroEmail': 'erro-email-encarregado-login',
                                                  'erroDados': 'erro-dados-encarregado-login'
                                  }

}

document.getElementById('email-encarregado-login').addEventListener('input', async function(e) {
    const emailEncarregado = e.target.value.trim()

    verificarErrosEmail(emailEncarregado, mapemantoCamposUsuarios['encarregado']['erroEmail'])

})
document.getElementById('btn-Entrar-encarregado').addEventListener('click', async function() {
    const emailEncarregado = document.getElementById('email-encarregado-login').value
    const senhaEncarregado = document.getElementById('senha-encaregado-login').value

    const resultado = await enviarDadosLoginUsuario(emailEncarregado, senhaEncarregado, 'encarregado')
    
    if (resultado['status'] != "ok"){
        validadorUI.exibirMensagemUnicaUsuario(mapemantoCamposUsuarios['encarregado']['erroDados'], "Erro encontrado, verifique o seu email ou senha", true)
    }else{
        console.log(resultado.urls)
        window.location.href = `${resultado.urls}?id=${resultado.id}`
        validadorUI.limparErroUnicoUsuario(mapemantoCamposUsuarios['encarregado']['erroDados']);
    }

})

function verificarErrosEmail(emailUsuario, tipoUsuario){
  const erroEncontradoEmail = verificarEmailUsuario(emailUsuario);
  if (erroEncontradoEmail !== null){
    
    validadorUI.exibirMensagemUnicaUsuario(tipoUsuario, erroEncontradoEmail['email'], true);
  }else{
    validadorUI.limparErroUnicoUsuario(tipoUsuario);
  }
}