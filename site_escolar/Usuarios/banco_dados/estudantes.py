from ..models import aluno 

def procurar_estudante(num_matricula) -> dict[str, str] | None:
    try:
        estudante_encontrado = aluno.objects.get(matricula=num_matricula)

        return estudante_encontrado
    except aluno.DoesNotExist:
        return None


def procurar_dado_estudante(dado_aluno: str) -> bool:
    dado_encontrado = False
    dados_aluno = aluno.objects.all().values()
    for dados in dados_aluno:
        for dado in dados.values():
            if dado == dado_aluno:
                dado_encontrado = True
    
    return dado_encontrado

def registrar_encarregado_aluno(tipo_encarregado: str, matricula_aluno: int) -> bool:
    
    tipo_encarregado_existe = False

    
    dados_aluno = aluno.objects.get(matricula = matricula_aluno)
    

    return
    
