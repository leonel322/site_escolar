import { procurarEstudanteRegistro, procurarProfessorRegistro, registrarEstudante, registrarEncarregado } from "../api/api-usuario.js";
import { verificarEmailUsuario,verificarNumMatriculaEstudante, verificarSenhaForteUsuario } from "../utils/dadosUsuariosRegistros.js";
import {verificarDadosEncarregado} from "../utils/validacoesEncarregadoRegistros.js";
import { verificarDadosEstudante } from "../utils/validacoesEstudanteRegistros.js";
import { verificarDadosProfessor} from "../utils/validacoesProfessorRegistros.js";

const mapemantoCamposUsuarios = {'Estudante': {
                                                "erroMatricula": 'erro-codigoEstudante-estudante-registro', 
                                                "erroEmail": 'erro-email-estudante-registro',
                                                "erroSenha": 'erro-senha-estudante-registro',
                                                "erroConfirmarSenha": 'erro-confirmarSenha-estudante-registro',
                                },
                                 'Encarregado': {
                                                    "erroMatricula":'erro-codigoEstudante-encarregado-registro',
                                                    "erroNome": 'erro-nome-encarregado-registro',
                                                    "erroBI": 'erro-biEncarregado-encaregado-registro',
                                                    "erroTelefone": 'erro-telefone-encarregado-registro',
                                                    "erroSenha": 'erro-senha-encarregado-registro',
                                                    "erroConfirmarSenha": 'erro-confirmarSenha-encarregado-registro',
                                                    "erroEmail": 'erro-email-encarregado-registro',
                                                    "erroTipoRelacao": 'erro-tipoRelacao-encarregado-registro'

                                },
                                'Professor':{
                                              'erroNome': 'erro-nome-completo-professor-registro',
                                              'erroNumeroFuncionario': 'erro-numero-funcionario-professor-registro',
                                              'erroEmail': 'erro-email-professor-registro',




                                }
}
let tempoEsperaMatricula = null;

// função para capturar o numero de matricula automaticamente
document.getElementById('num-matricula').addEventListener('input', function (e) {
  const num_matricula = e.target.value.trim();
  
  const listaCampoId = {'nome-completo-estudante-registro': "", 'classe-estudante-registro': "", 'nome-escola-estudante-registro': ""};
  const erroEncontradoNumMatricula = verificarNumMatriculaEstudante(num_matricula);
  const chaveID = mapemantoCamposUsuarios['Estudante']['erroMatricula'];
  const extensao = '-estudante-registro';
  if(!verificarCodigoUsuario(chaveID, erroEncontradoNumMatricula, extensao, listaCampoId)){
    return;
  }else{
    
    validadorUI.exibirMensagemUnicaUsuario(chaveID, "Verificando...", false);
    procurarEstudante(num_matricula, chaveID, extensao, listaCampoId);
  }

})


document.getElementById('codigo-aluno-encarregado-registro').addEventListener('input', function(e){
  const num_matricula = e.target.value.trim();
  
  const erroEncontradoNumMatricula = verificarNumMatriculaEstudante(num_matricula);

  const chaveID = mapemantoCamposUsuarios['Encarregado']['erroMatricula'];
  const extensao = '-encarregado-registro';
  
  if(!verificarCodigoUsuario(chaveID, erroEncontradoNumMatricula, extensao, null)){
    return;
  }else{
    
    validadorUI.exibirMensagemUnicaUsuario(chaveID, "Verificando...", false);
    procurarEstudante(num_matricula, chaveID, extensao, mapemantoCamposUsuarios['Encarregado']);
  }
})
function verificarCodigoUsuario(chaveID, erroEncontrado, listaCampoId){

  clearTimeout(tempoEsperaMatricula);

  console.log(chaveID)
  validadorUI.exibirMensagemUnicaUsuario(chaveID, "", false);
  validadorUI.limparErroUnicoUsuario(chaveID);
  
  if(erroEncontrado !== null){
    console.log(erroEncontrado)
    validadorUI.exibirMensagemUnicaUsuario(chaveID, erroEncontrado['codigoEstudante'], true);
    validadorUI.limparDadosUsuario(listaCampoId)
    return false;
  }

  return true;

}

function procurarEstudante(num_matricula, chaveID, extensao, listaCampoId){
  tempoEsperaMatricula = setTimeout( async function(){
    const estudanteEcontrado = await procurarEstudanteRegistro(num_matricula);
    
    if(estudanteEcontrado['status'] !== "tudo certo"){
      
      validadorUI.exibirMensagemUnicaUsuario(chaveID, "Numero de matricula não encontrado", true);
      validadorUI.limparDadosUsuario(listaCampoId);
    }else{
      validadorUI.limparErroUnicoUsuario(chaveID);
      preencherDadosUsuario(estudanteEcontrado['dados_estudante'], extensao);
    }

  }, 2000);
}

//função para preencher os dados do usuario

function preencherDadosUsuario(listaCampoId, extensao){
  
  for(const campoId in listaCampoId){
    
    const elementoDados = document.getElementById(campoId + extensao);
    if(elementoDados){
      elementoDados.value = listaCampoId[campoId];
    }
  }
}

// botão para criar a conta do estudante
document.getElementById('btn-criar-conta-estudante').addEventListener('click', () => {

 
  const numMatricula = document.getElementById('num-matricula').value;
  const email = document.getElementById('email-registro-estudante').value;
  const senha = document.getElementById('senha-estudante-registro').value;
  const confSenha = document.getElementById('confirmar-senha-estudante-registro').value;
  const dadosEstudante = {'codigoEstudante': numMatricula,
                            'email': email,
                            'senha': senha,
                            'confirmarSenha': confSenha
                          }

  const erroEncontrado = verificarDadosEstudante(dadosEstudante);

  
  if(verificarErroJavaScript('Estudante', erroEncontrado, senha)){
    console.log("Erro no javaScript");
  }else{
    registrarEstudante(dadosEstudante)
      .then(Resposta =>{
        //Resposta['status'] !== 'ok'
        
        if(Resposta['status'] !== 'ok'){
          validadorUI.exibirErrosDjango(mapemantoCamposUsuarios['Estudante'], Resposta);
          console.log("tem erro django")
          return;
        }
        else{
          console.log("nao tem erro")
        }
      })
  }
  
    
})

//função para capturar caracteres do input email do registro do encarregado
document.getElementById('email-encarregado-registro').addEventListener('input', async function(e) {
  const emailEncarregado = e.target.value.trim();
  verificarErrosEmail(emailEncarregado, mapemantoCamposUsuarios['Encarregado']['erroEmail']);
})

//função para capturar caracteres do input email do registro do estudante
document.getElementById('email-registro-estudante').addEventListener('input', async function(e) {
  
  const emailEstudante = e.target.value.trim();
  verificarErrosEmail(emailEstudante, mapemantoCamposUsuarios['Estudante']['erroEmail']);
})

//função para capturar caracteres do input email do registro do professor
document.getElementById('email-professor-registro').addEventListener('input', async function (e) {
  const emailProfessorRegistro = e.target.value.trim();
  verificarErrosEmail(emailProfessorRegistro, mapemantoCamposUsuarios['Professor']['erroEmail'])
})

//função para verificar e exibir erros no email
function verificarErrosEmail(emailUsuario, tipoUsuario){
  const erroEncontradoEmail = verificarEmailUsuario(emailUsuario);
  if (erroEncontradoEmail !== null){
    
    validadorUI.exibirMensagemUnicaUsuario(tipoUsuario, erroEncontradoEmail['email'], true);
  }else{
    validadorUI.limparErroUnicoUsuario(tipoUsuario);
  }
}


// botão para se registrar como encarregado
document.getElementById('btn-criar-conta-encarregado').addEventListener('click', () => {
  const nomeCompletoEncarregado = document.getElementById('nome-completo-encarregado-registro').value;
  const tipoRelacaoEncarregadoEstudante = document.getElementById('tipo-relacao-encarregado-estudante-registro').value;
  const biEncarregado = document.getElementById('BI/passaporte-encarregado-registro').value;
  const telefoneEncarregado = document.getElementById('telefone-encarregado-registro').value;
  const codigoAlunoEncarregado = document.getElementById('codigo-aluno-encarregado-registro').value;
  const emailEncarregado = document.getElementById('email-encarregado-registro').value;
  const senhaEncarregado = document.getElementById('senha-encarregado-registro').value;
  const confSenhaEncarregado = document.getElementById('confirmar-senha-encarregado-registro').value

  const dadosEncarregado = {'nome': nomeCompletoEncarregado,
                             'tipoRelacao': tipoRelacaoEncarregadoEstudante,
                             'biEncarregado': biEncarregado,
                             'telefone': telefoneEncarregado,
                             'codigoEstudante': codigoAlunoEncarregado,
                             'email': emailEncarregado,
                             'senha': senhaEncarregado,
                             'confirmarSenha': confSenhaEncarregado
  }
  const erroEncontrado = verificarDadosEncarregado(dadosEncarregado)
  
  if(verificarErroJavaScript('Encarregado', erroEncontrado, senhaEncarregado)){
    console.log("TEM ERRO NO JAVASCRIPT")
  }else{
    registrarEncarregado(dadosEncarregado)
      .then(Resposta =>{
        //Resposta['status'] !== 'ok'
        console.log(Resposta)
        if(Resposta['status'] !== 'ok'){
          validadorUI.exibirErrosDjango(mapemantoCamposUsuarios['Encarregado'], Resposta);
          console.log("tem erro django")
          return;
        }
        else{
          Resposta.id
          //window.location.href = `${Resposta.urls}?id=${Resposta.id}`
          validadorUI.limparDadosUsuario({'nome': 'nome-completo-encarregado-registro',
                                          'BI': 'BI/passaporte-encarregado-registro',
                                          'telefone': 'telefone-encarregado-registro',
                                          'matricula': 'codigo-aluno-encarregado-registro',
                                          'email': 'email-encarregado-registro',
                                          'senha': 'senha-encarregado-registro',
                                          'confSenha': 'confirmar-senha-encarregado-registro'
          })
        }
      })
  }

})

//função para registrar o professor
document.getElementById('btn-professor-registro').addEventListener('click', () => {
  const numeroProfessor = document.getElementById('numero-funcionario').value;
  const emailProfessor = document.getElementById('email-professor-registro').value;
  const senhaProfessor = document.getElementById('senha-professor-registro').value;
  const confirmarSenhaProfessor = document.getElementById('confirmar-senha-professor-registro').value;
  const nomeProfessor = document.getElementById('nome-completo-professor-registro').value;
  
  
  const dadosProfessor = {'nomeProfessor': nomeProfessor,
                          'numeroFuncionario': numeroProfessor,
                          'email': emailProfessor,
                          'senha': senhaProfessor,
                          'confirmarSenha': confirmarSenhaProfessor
  }
  const erroEncontrado = verificarDadosProfessor(dadosProfessor);
    
  if (verificarErroJavaScript('Professor', erroEncontrado, senhaProfessor)){
    console.log("tem erro")
  }else{
    console.log("não tem erro")
  }
})

//função para verificar exibir erros encontrados pelo javaScrip, o .toLowerCase() foi usado para evitar retrabalho
function verificarErroJavaScript(tipoUsuario, erroEncontrado, senhaUsuario){
  validadorUI.limparErros(mapemantoCamposUsuarios[tipoUsuario]);
  document.getElementById('erro-senha-' + tipoUsuario.toLowerCase() + '-registro').classList.remove('hidden');
  if(erroEncontrado['status']){
    const segurancaSenha = verificarSenhaForteUsuario(senhaUsuario);
    
    validadorUI.exibirErrosDjango(mapemantoCamposUsuarios[tipoUsuario], erroEncontrado)
    
    validadorUI.exibirErroSenha(segurancaSenha['nivel_1'], 'erro-senha-tamanho-'+ tipoUsuario.toLowerCase())
    validadorUI.exibirErroSenha(segurancaSenha['nivel_2'], 'erro-senha-letra-'+ tipoUsuario.toLowerCase())
    validadorUI.exibirErroSenha(segurancaSenha['nivel_3'], 'erro-senha-numero-' + tipoUsuario.toLowerCase());
    return true;
  }
  return false;
}

//função para capturar os caracteres digitados na senha
document.getElementById('senha-encarregado-registro').addEventListener('input', async function (e) {
  const senhaDigitada = e.target.value.trim();

  const listaCampoId = {'confirmarSenha': 'confirmar-senha-encarregado-registro',
                        'erroSenha': 'erro-senha-encarregado-registro',
                        'erroConfirmarSenha': 'erro-confirmarSenha-encarregado-registro'} 
  verificarSenhaUsuario(senhaDigitada, listaCampoId, '-encarregado')
  
})



//função para capturar os caracteres digitados no confirmar senha do encarregado no registro
document.getElementById('confirmar-senha-encarregado-registro').addEventListener('input', async function(e) {
  const confirmarSenha = e.target.value.trim();
  const senha = document.getElementById('senha-encarregado-registro').value;
  const elementoErroConfirmarSenha = document.getElementById('erro-confirmarSenha-encarregado-registro');

  verificarConfirmarSenha(elementoErroConfirmarSenha, senha, confirmarSenha);
})



//função para capturar caracteres da senha digitada pelo aluno no registro
document.getElementById('senha-estudante-registro').addEventListener('input', async function (e) {
  const senhaDigitada = e.target.value.trim();

  const listaCampoId = {'confirmarSenha': 'confirmar-senha-estudante-registro',
                        'erroSenha': 'erro-senha-estudante-registro',
                        'erroConfirmarSenha': 'erro-confirmarSenha-estudante-registro'};
  verificarSenhaUsuario(senhaDigitada, listaCampoId, '-estudante');
})

//função para capturar os caracteres digitados no confirmar senha do encarregado no registro
document.getElementById('confirmar-senha-estudante-registro').addEventListener('input', async function(e) {
  const confirmarSenha = e.target.value.trim();
  const senha = document.getElementById('senha-estudante-registro').value;
  const elementoErroConfirmarSenha = document.getElementById('erro-confirmarSenha-estudante-registro');

 verificarConfirmarSenha(elementoErroConfirmarSenha, senha, confirmarSenha);
})

//função para capturar os caracteres da senha do professor no registro
document.getElementById('senha-professor-registro').addEventListener('input', async function (e) {
  
  const senhaDigitada = e.target.value.trim();

  const listaCampoId = {'confirmarSenha': 'confirmar-senha-professor-registro',
                        'erroSenha': 'erro-senha-professor-registro',
                        'erroConfirmarSenha': 'erro-confirmarSenha-professor-registro'} 
  verificarSenhaUsuario(senhaDigitada, listaCampoId, '-professor')

  
})

//função para capturar os caracteres no confirmar senha do professor registro
document.getElementById('confirmar-senha-professor-registro').addEventListener('input', async function (e) {

  const confirmarSenha = e.target.value.trim();
  const senha = document.getElementById('senha-professor-registro').value;
  const elementoErroConfirmarSenha = document.getElementById('erro-confirmarSenha-professor-registro');

  verificarConfirmarSenha(elementoErroConfirmarSenha, senha, confirmarSenha)

})
function verificarConfirmarSenha(elementoErroConfirmarSenha, senha, confirmarSenha){
  elementoErroConfirmarSenha.classList.remove('hidden');
    
    if(confirmarSenha !== senha){
      elementoErroConfirmarSenha.textContent = "As senhas não são iguais";
      elementoErroConfirmarSenha.classList.toggle('text-green-600', false);
    }else{
      elementoErroConfirmarSenha.textContent = "As senhas são iguais";
      elementoErroConfirmarSenha.classList.toggle('text-green-600', true);
    }
}
  
//função para verificar a senha digitada pelo usuario
function verificarSenhaUsuario(senhaDigitada, listaCampoId, extensao){

  const confirmarSenha = document.getElementById(listaCampoId['confirmarSenha']).value;
  document.getElementById(listaCampoId['erroSenha']).classList.remove('hidden');
  const elementoErroConfirmarSenha = document.getElementById(listaCampoId['erroConfirmarSenha']);

  const segurancaSenha = verificarSenhaForteUsuario(senhaDigitada);
  
  validadorUI.exibirErroSenha(segurancaSenha['nivel_1'], 'erro-senha-tamanho' + extensao);
  validadorUI.exibirErroSenha(segurancaSenha['nivel_2'], 'erro-senha-letra' + extensao);
  validadorUI.exibirErroSenha(segurancaSenha['nivel_3'], 'erro-senha-numero' + extensao);
  
  elementoErroConfirmarSenha.classList.remove('hidden');
  if(confirmarSenha.length === 0){
    
  }
  else if(senhaDigitada !== confirmarSenha){
    elementoErroConfirmarSenha.classList.toggle('text-green-600', false);
    elementoErroConfirmarSenha.textContent = "As senhas não são iguais";
    
  }else{
    elementoErroConfirmarSenha.textContent = "As senhas são iguais";
    elementoErroConfirmarSenha.classList.toggle('text-green-600', true);
  }

}
