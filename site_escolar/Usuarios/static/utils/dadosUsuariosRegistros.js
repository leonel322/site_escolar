
export function verificarEmailUsuario(emailUsuario){

    
    if(!emailUsuario || emailUsuario.length === 0){
        return {'email': "O email não pode esta vazio"};
    }

    const partes = emailUsuario.split("@");

    if(partes.length !== 2){
        return {'email': "Formato de email invalido"};
    }

    const [local, dominio] = partes;

    if(local.length === 0){
        return {'email': "O email precisa ter texto antes do @"};
    }
    if(local.length === 0){
        return {'email': "O email precisa ter texto depois do @"};
    }


    if(!dominio.includes('.')){
        return {'email': "Dominio precisa de ter o . (ponto)"};
    }

    if(emailUsuario.includes(' ')){
        return {'email': "Email não pode conter espaços"};
    }

    const partesDominio = dominio.split('.');
    const extensao = partesDominio[partesDominio.length-1];
    if(extensao.length < 2){
        return {'email': "Email invalido"};
    }

    if(dominio.endsWith('.')){
        return {'email': "O ponto não pode esta no final do email"};
    }

    if(dominio.startsWith('.')){
        return {'email': "O ponto não pode esta no logo apos do @"};
    }


    return null;
}


export function verificarTelefoneUsuario(numTelefone){

    numTelefone = numTelefone.trim().toUpperCase()
    const prefixoTelefonico = "+244";
    const prefixo = numTelefone.substring(0, 4);

    
    if(prefixo !== prefixoTelefonico){
        numTelefone = prefixoTelefonico + numTelefone;
    }
    const primeiroNum = numTelefone.charAt(4);

    if(primeiroNum !== "9"){
        return {'telefone': "numero de telefone invalido"};
    }
    if(numTelefone.length > 13){
        return {'telefone': "este telefone possui números a mais"};
    }

    const numeros = numTelefone.substring(1, 13);
    numeros.trim()

    
    if(/[A-Z]/.test(numeros)){
        return {'telefone': "apenas numeros permitidos"};
    }
        
    return null;

}  


export function verificarSenhaForteUsuario(senhaUsuario){
    
    
    const segurancaSenha = {'nivel_1': false, 'nivel_2': false, 'nivel_3': false}

    if(senhaUsuario.length >= 8){
        segurancaSenha['nivel_1'] = true;
        
    }
    
    if(/[A-Za-z]/.test(senhaUsuario)){
        segurancaSenha['nivel_2'] = true;
    }

    if(/\d/.test(senhaUsuario)){
        segurancaSenha['nivel_3'] = true;
    }
    
    return segurancaSenha;
}

export function verificarNumMatriculaEstudante(num_matricula){
    
    num_matricula = num_matricula.toString().trim().toUpperCase()
    
    if(num_matricula.length === 0){
        
        return {'codigoEstudante': "Digite o número da matricula"};
    }
     
    if (/[A-z]/.test(num_matricula)) {
        return {'codigoEstudante': "O número de matricula é composto apenas por números"};
    }
    
    
    return null
        
}

export function verificarSenhaUsuario(segurancaSenha, senhaDigitada, confirmarSenha){

    for(const nivel in segurancaSenha){
        if(!segurancaSenha[nivel]){
            return false;
        }
    }

    if(senhaDigitada !== confirmarSenha){
        return false;
    }

    return true;
}