

//função para exibir mensagem ou erro do codigo usuario
function exibirMensagemUnicaUsuario(campoIdUsuario, mensagemErro, erroEncontrado){

    const elementoErro = document.getElementById(campoIdUsuario);
    if(elementoErro){
            elementoErro.classList.toggle('text-green-600', !erroEncontrado);
            elementoErro.textContent = mensagemErro;
            elementoErro.classList.remove('hidden');
        }

}

//função para limpar os dados do usuario
function limparDadosUsuario(listaCampoId){
  for(const campoId in listaCampoId){
    const elementoDados = document.getElementById(campoId);
    if(elementoDados){
      elementoDados.value = "";
    }
  }
}

function limparErros(listaCampoId){
  //console.log(listaCampoId)
  for(const campoId in listaCampoId){
    
    const elementoErro = document.getElementById(listaCampoId[campoId]);
    if(elementoErro){
       
    elementoErro.classList.add('hidden');}
  }
}

function limparErroUnicoUsuario(campoId){

    const elementoErro = document.getElementById(campoId)

    if(elementoErro){
        elementoErro.classList.add('hidden');
    }
}

function exibirErrosUsuario(mapemantoCamposUsuarios){
  console.log(mapemantoCamposUsuarios)
    for(const id in mapemantoCamposUsuarios){
        //console.log(id)
        const elementoErro = document.getElementById(id);

        if(elementoErro){
            //console.log(mapemantoCamposUsuarios[id])
            elementoErro.textContent = mapemantoCamposUsuarios[id]
            elementoErro.classList.remove('hidden');
        }
    }
}

function exibirErrosDjango(mapemantoCamposUsuarios, listaErros){

  for(const idErro in listaErros){
    
    const elementoErro = document.getElementById(mapemantoCamposUsuarios[idErro])
    if(elementoErro){
      //console.log(mapemantoCamposUsuarios[idErro])
      elementoErro.textContent = listaErros[idErro]
      elementoErro.classList.toggle('text-green-600', false)
      elementoErro.classList.remove('hidden');
    }
  }
}

//função para exibir os erros da senha digitada
function exibirErroSenha(segurancaSenha, campoId){
  
  
  const elementoErroSenha = document.getElementById(campoId);
  //console.log(campoId)
  if(elementoErroSenha){
    elementoErroSenha.classList.toggle('text-red-600', !segurancaSenha);
    elementoErroSenha.classList.toggle('text-green-600', segurancaSenha);
    elementoErroSenha.querySelector('span').textContent = segurancaSenha ? '✅':'❌';
    elementoErroSenha.classList.remove('hidden');
  }

}

window.validadorUI = {
    exibirMensagemUnicaUsuario,
    exibirErrosUsuario,
    exibirErroSenha,
    exibirErrosDjango,
    limparDadosUsuario,
    limparErros,
    limparErroUnicoUsuario,

}