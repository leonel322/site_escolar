from ..models import encarregado, AlunoEncarregado, Usuarios, BiEncarregado
from ..models import aluno
from django.contrib.auth.hashers import make_password, check_password

def salvar_encarregado(dados_encarregado: dict) -> bool | int:
    
    try:
        id_aluno_encontrado = aluno.objects.get(matricula = dados_encarregado['codigoEstudante'])
    except aluno.DoesNotExist:
        return False
    
    novo_usuario = Usuarios(tipo_usuario = 'encarregado',
        
    )
    novo_usuario.save()


    print(f"id usuario: {novo_usuario.id}")
    encarregado_novo = encarregado(nome = dados_encarregado['nome'],
                                   senha = make_password(dados_encarregado['senha']),
                                   tipo_relacao = dados_encarregado['tipoRelacao'],
                                   BI = dados_encarregado['biEncarregado'],
                                   telefone = '+244' + dados_encarregado['telefone'],
                                   email = dados_encarregado['email'],
                                   id_usuario = novo_usuario,
                                   )
    
    encarregado_novo.save() 
    registrar_BI = BiEncarregado.objects.get(numero = dados_encarregado['biEncarregado'])
    registrar_BI.registrado = 'S'
    registrar_BI.save()
    ligar_aluno_encarregado = AlunoEncarregado(id_aluno = id_aluno_encontrado,
                                               id_encarregado = encarregado_novo

    )

    ligar_aluno_encarregado.save()


def procurar_dado_encarregado(dado_encarregado: str) -> bool:
    dado_encontrado = False
    dados_encarregado = encarregado.objects.all().values()
    for dados in dados_encarregado:
        for dado in dados.values():
            #print(f"dado importado: {dado}")
            if dado == dado_encarregado:
                
                dado_encontrado = True
    
    return dado_encontrado

def verificar_BI_registrados_aluno(num_matricula, bi_encarregado):

    try:
        dados_estudante = aluno.objects.get(matricula = num_matricula)
        BI_registrados = BiEncarregado.objects.filter(id_aluno = dados_estudante.id)
        for BI in BI_registrados:
            if str(bi_encarregado).split() == str(BI).split():

                if BI.registrado == 'S':
                    return "Este BI já está sendo usado"
                return None
        
        return "Este BI não está registrado no estudante desejado"
    except aluno.DoesNotExist or BiEncarregado.DoesNotExist:
        return "erro ao procurar o BI"

def verificar_senha_encarregado(senha_digitada: str, email_digitada: str):

    dados_encarregado = encarregado.objects.get(email = email_digitada)
    senha_inportada = dados_encarregado.senha
    print(f"senha importada: {senha_inportada}")
    if check_password(senha_digitada, senha_inportada):
        return True    
