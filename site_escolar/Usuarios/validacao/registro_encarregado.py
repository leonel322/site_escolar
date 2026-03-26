from .utils import verificar_nome_usuario, verificar_email_usuario,  verificar_numero_matricula_estudante, verificar_senha_forte_usuario, verificar_numero_telefone_usuario, verificar_senha_usuario
from ..banco_dados.encarregado import procurar_dado_encarregado, verificar_BI_registrados_aluno
def verificar_dados_encarregado_registro(dados_encarregados: dict[str, str]) -> dict[str, str]:
    
    erros_encontrados = {'status': "ok"}
    
    erro_encontrado_nome = verificar_nome_usuario(dados_encarregados['nome'])
    if erro_encontrado_nome != None:
        erros_encontrados['erroNome'] = erro_encontrado_nome['nome']
        
    erro_encontrado_tipo_relacao = verificar_relacao_estudante_encarregado(dados_encarregados['tipoRelacao'])
    if erro_encontrado_tipo_relacao != None:
        erros_encontrados['erroTipoRelacao'] = erro_encontrado_tipo_relacao['tipoRelacao']
        
    erro_encontrado_telefone = verificar_numero_telefone_usuario(dados_encarregados['telefone'])
    if erro_encontrado_telefone != None:
        erros_encontrados['erroTelefone'] = erro_encontrado_telefone['telefone']
        
    erro_encontrado_BI = verificar_BI_encarregado(dados_encarregados['biEncarregado'], dados_encarregados['codigoEstudante'])
    if erro_encontrado_BI != None:
        erros_encontrados['erroBI'] = erro_encontrado_BI['biEncarregado']
    
    erro_encontrado_matricula = verificar_numero_matricula_estudante(dados_encarregados['codigoEstudante'])
    if erro_encontrado_matricula != None:
        if erro_encontrado_matricula.get('encarregado'):
            pass
        else:
            erros_encontrados['erroCodigoMatricula'] = erro_encontrado_matricula['matricula']
        
    erro_encontrado_email = verificar_email_usuario(dados_encarregados['email'])
    
    if erro_encontrado_email != None:
        erros_encontrados['erroEmail'] = erro_encontrado_email['email']
        
    erro_encontrando_senha = verificar_senha_usuario(dados_encarregados['senha'], dados_encarregados['confirmarSenha'])
    if erro_encontrando_senha != None:
        erros_encontrados['senha'] = "erro na senha"
        
    seguranca_senha = verificar_senha_forte_usuario(dados_encarregados['senha'])
    for status in seguranca_senha.values():
        if status == "erro":
            erros_encontrados.update(seguranca_senha)
        else:
            erros_encontrados.update(seguranca_senha)
            
    if len(erros_encontrados) > 4:
        erros_encontrados['status'] = "erro"
    
    
    return erros_encontrados

def verificar_relacao_estudante_encarregado(tipo_relacao: str) -> dict[str, str] | None:
    
    lista_tipo_relacionamento = ["pai", "mãe", "tutor"]
    if tipo_relacao.lower().strip() not in lista_tipo_relacionamento:
        return {'tipoRelacao': "Selecione o tipo de relacionamento com o estudante"}
    
    return None

def verificar_BI_encarregado(BI_encarregado: str, num_matricula) -> dict[str, str] | None:
    
    BI_encarregado = BI_encarregado.upper().strip()
    
    tem_letra= any(caractere.isalpha() for caractere in BI_encarregado[0:9])
    
    tem_simbolos = any(not caractere.isalnum() for caractere in BI_encarregado[0:9])
    
    posicao_9 = any(caractere.isalpha() for caractere in BI_encarregado[9:10])
    
    posicao_10 = any(caractere.isalpha() for caractere in BI_encarregado[10:11])
    
    ultimos_digitos = any(caractere.isalpha() for caractere in BI_encarregado[11:])
    
    if len(BI_encarregado) < 11:
        return {'biEncarregado': "O NIF deve ter pelo menos 11 caracteres"}
    
    if tem_letra or tem_simbolos:
        return {'biEncarregado': "Os primeiros 9 numeros não podem conter letras ou simbolos"}
    
    if not posicao_9 or not posicao_10:
        return {'biEncarregado': "As posições 10 e 11 devem ser letras"}
    
    if ultimos_digitos and len(BI_encarregado):
        return {'biEncarregado': "Os ultimos digitos devem conter apenas numeros"}
    
    if procurar_dado_encarregado(BI_encarregado):
        return {'biEncarregado': "Este BI já está registrado"}
    
    BI_registrado = verificar_BI_registrados_aluno(num_matricula, BI_encarregado)
    if BI_registrado != None:
        return {'biEncarregado': BI_registrado}
    
    return None

