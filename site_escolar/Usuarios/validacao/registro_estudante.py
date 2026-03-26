from .utils import verificar_email_usuario, verificar_senha_forte_usuario, verificar_senha_usuario, verificar_numero_matricula_estudante
def verificar_dados_estudante_registro(dados_estudante: dict[str, str]) -> dict[str, str] | None:
    
    erros_encontrados = {'status': "ok"}
    
    erro_encontrado_email = verificar_email_usuario(dados_estudante['email'])
    if erro_encontrado_email is not None:
        erros_encontrados['erroEmail'] = erro_encontrado_email['email']
    
    seguranca_senha = verificar_senha_forte_usuario(dados_estudante['senha'])
    
    for status in seguranca_senha.values():
        if status == "erro":
            erros_encontrados.update(seguranca_senha)
        else:
            erros_encontrados.update(seguranca_senha)
    erro_encontrado_senha = verificar_senha_usuario(dados_estudante['senha'], dados_estudante['confirmarSenha'])
    
    if erro_encontrado_senha is not None:
        erros_encontrados.update(erro_encontrado_senha)
        
    erro_encontrado_matricula = verificar_numero_matricula_estudante(dados_estudante['codigoEstudante'])
    if erro_encontrado_matricula is not None:
        erros_encontrados['erroMatricula'] = erro_encontrado_matricula['matricula']
        
    if len(erros_encontrados) > 4:
        erros_encontrados['status'] = "erro"
        
    return erros_encontrados
    