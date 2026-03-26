from django.core.validators import validate_email
from django.core.exceptions import ValidationError
from ..banco_dados.estudantes import procurar_estudante, procurar_dado_estudante
from ..banco_dados.encarregado import procurar_dado_encarregado


def verificar_senha_usuario(senha_usuario: str, confirmar_senha_usuario: str) -> dict[str, str] | None:
    
    if len(senha_usuario) == 0:
        return {'senha': "Digite a sua senha"}
    elif len(confirmar_senha_usuario) == 0:
        return {'erroConfirmarSenha': "Digite a sua senha novamente"}
    if senha_usuario != confirmar_senha_usuario:
        return {'erroConfirmarSenha': "As senhas não são iguais"}
    else:
        return None
    
def verificar_nome_usuario(nome_usuario: str):
    
    if len(nome_usuario) == 0:
        return {'nome': "O nome não pode está vazio"}
    
    return None  
def verificar_senha_forte_usuario(senha_usuario: str) -> dict[str, str] | None:
    
    tem_letras = any(caractere.isalpha() for caractere in senha_usuario)
    tem_numeros = any(caractere.isdigit() for caractere in senha_usuario)
    seguranca_senha = {'erroSenhaTamanho': "ok", 'erroSenhaLetra': "ok", 'erroSenhaNumero': "ok"}
    if len(senha_usuario) < 8:
        seguranca_senha['erroSenhaTamanho'] = "erro"
    if not tem_letras:
        seguranca_senha['erroSenhaLetra'] = "erro"
    if not tem_numeros:
        seguranca_senha['erroSenhaNumero'] = "erro"
        
    return seguranca_senha

def verificar_numero_telefone_usuario(telefone_usuario: str) -> dict[str, str] | None:
    
    max_numero = 13
    min_numero = 9
    primeiro_numero_padrao = "9"
    prefixo_angola = "+244"
    if telefone_usuario[0:4] != "+244":
        telefone_usuario = prefixo_angola + telefone_usuario
    
    
    tem_letras = any(caractere.isalpha() for caractere in telefone_usuario)
    tem_simbolo = any(not caractere.isalnum() for caractere in telefone_usuario[1:12])
    
    if len(telefone_usuario) == 4:
        return {'telefone': "Digite o seu numero de telefone"}
    if len(telefone_usuario) > max_numero or len(telefone_usuario) < min_numero or telefone_usuario[4:5] != primeiro_numero_padrao:
        return {'telefone': "numero de telefone invalido"}
    if tem_letras:
        return {'telefone': "O numero de telefone não pode conter letras"}
    if tem_simbolo:
        return {'telefone': "O numero não pode conter simbolos, apenas o +244 no inicio"}
    
    if procurar_telefone_db(telefone_usuario):
        return {'telefone': "Este telefone já está sendo usado"}
    
    return None
    
def verificar_numero_matricula_estudante(numero_matricula: str) -> dict[str, str] | None:
    
    tem_letras = any(caractere.isalpha() for caractere in numero_matricula)
    tem_simbolos = any(not caractere.isalnum() for caractere in numero_matricula)
    
    if len(numero_matricula) == 0:
        return {'matricula': "Digite o numero de matricula do estudante"}
    if tem_letras:
        return {'matricula': "O numero de matricula não pode conter letras"}
    if tem_simbolos:
        return {'matricula': "O numero de matricula não pode conter simbolos"}
    
    
    usuario_encontrado = procurar_estudante(numero_matricula)

    if usuario_encontrado == None:
        return {'matricula': "Número de matricula não encontradoo"}
    if usuario_encontrado.conta_criada == 's':
        return {'matricula': "Uma conta já foi criada com este número de matricula", 'encarregado': True}
    
    return None

def verificar_email_usuario(email: str) -> dict[str, str] | None:
    
    try:
        validate_email(email)
        if procurar_email_db(email):
            return {'email': "Este email já está sendo usado"}
        return None
    except ValidationError:
        return {'email': "Email invalido"}
    

    

def procurar_email_db(email: str) -> bool:

    email_encontrado = False

    if procurar_dado_encarregado(email):
        email_encontrado = True
    elif procurar_dado_estudante(email):
        email_encontrado = True

    return email_encontrado
def procurar_telefone_db(telefone):

    telefone_econtrado = False

    if procurar_dado_encarregado(telefone):
        telefone_econtrado = True

    return telefone_econtrado 