from django.db import models

class Usuarios(models.Model):
    tipo_usuario = models.CharField(max_length=100)
    email = models.EmailField(max_length=254, default=True)

    def __str__(self):
        return self.email 

class Curso(models.Model):
    nome = models.CharField(max_length=100)

    def __str__(self):
        return self.nome
    
class aluno(models.Model):
    nome = models.CharField(max_length=100, default=True)
    matricula = models.IntegerField(default=True)
    email = models.EmailField(max_length=254, default=True)
    
    TURMA_CHOICES = [
        ('A', 'TURMA A'),
        ('B', 'TURMA B'),
        ('C', 'TURMA C'),
    ]
    turma = models.CharField(max_length=1, choices=TURMA_CHOICES, default=True)
    
    CLASSE_CHOICES = [
        ('10', '10ª Classe'),
        ('11', '11ª Classe'),
        ('12', '12ª Classe'),
        ('13', '13ª Classe'),
    ]
    classe = models.CharField(max_length=2, default=True, choices=CLASSE_CHOICES)

    TURNO_CHOICES = [
        ('M', 'Manhã'),
        ('T', 'Tarde'),
        ('N', 'Noite'),
    ]
    turno = models.CharField(max_length=1, choices=TURNO_CHOICES, default=True)

    sala = models.CharField(max_length=10, default=True)

    CONTA_CHOICES = [
        ('S', 'Conta Criada'),
        ('N', 'Conta Não Criada'),
    ]

    conta_criada = models.CharField(max_length=1, choices=CONTA_CHOICES, default='N')
    id_usuario = models.ForeignKey(Usuarios, on_delete=models.CASCADE)
    id_curso = models.ForeignKey(Curso, on_delete=models.CASCADE, null=True, blank=True)
    

    def __str__(self):
        return self.nome

class Disciplina(models.Model):
    nome = models.CharField(max_length=50, default='')

    def __str__(self):
        return self.nome
class Trimestre(models.Model):
    numero = models.IntegerField()
    ano_letivo = models.CharField(max_length=10)
    data_inicio = models.CharField(max_length=10)
    data_fim = models.CharField(max_length=10)

    def __str__(self):
        return f"{self.ano_letivo} - {self.numero}º trimestre"
    



class Nota(models.Model):
    id_aluno = models.ForeignKey(aluno, on_delete=models.CASCADE, related_name='notas')
    id_disciplina = models.ForeignKey(Disciplina, on_delete=models.CASCADE)
    id_trimestre = models.ForeignKey(Trimestre, on_delete=models.CASCADE)

    nota_professor = models.DecimalField(max_digits=4, decimal_places=1)
    nota_Trimestre = models.DecimalField(max_digits=4, decimal_places=1)
    nota_avaliacao = models.DecimalField(max_digits=4, decimal_places=1)

    class Meta:
        unique_together = ['id_aluno', 'id_disciplina', 'id_trimestre']

    def __str__(self):
        return f"{self.id_aluno.nome} - {self.id_disciplina.nome}"
    
class presenca(models.Model):
    id_aluno = models.ForeignKey(aluno, on_delete=models.CASCADE, related_name='presencas')
    id_disciplina = models.ForeignKey(Disciplina, on_delete=models.CASCADE)
    id_trimestre = models.ForeignKey(Trimestre, on_delete=models.CASCADE)
    motivo = models.CharField(max_length=100, default='')
    data = models.DateField(auto_now_add=True)
    tempo = models.IntegerField(default=1)

    STATUS_CHOICES = [
        ('P', 'Presente'),
        ('F', 'Falta'),
        ('J', 'Falta Justificada'),
        ('A', 'Atestado'),
    ]

    status = models.CharField(max_length=1, choices=STATUS_CHOICES)

    class Meta:
        unique_together = ['id_aluno', 'id_disciplina', 'data']

    def __str__(self):
        return f"{self.id_aluno.nome} - {self.data} - {self.get_status_display()}"
    
class MatriculaDisciplina(models.Model):
    id_aluno = models.ForeignKey(aluno, on_delete=models.CASCADE, related_name='disciplinas_cursadas')
    id_disciplina = models.ForeignKey(Disciplina, on_delete=models.CASCADE)
    id_trimestre = models.ForeignKey(Trimestre, on_delete=models.CASCADE)
    data_matricula = models.DateField(auto_now_add=True)

    class Meta:
        unique_together = ['id_aluno', 'id_disciplina', 'id_trimestre']

    def __str__(self):
        return f"{self.id_aluno.nome} - {self.id_disciplina.nome}"

class encarregado(models.Model):
    nome = models.CharField(max_length=100, default=True)
    senha = models.CharField(max_length=200, default=True)
    tipo_relacao = models.CharField(max_length=50, default=True)
    BI = models.CharField(max_length=50, default=True)
    telefone = models.CharField(max_length=20, default=True)
    email = models.EmailField(max_length=254, default=True)
    endereco = models.CharField(max_length=200, default='')
    conta_verificada = models.CharField(max_length=6, default='S')
    conta_ativa = models.CharField(max_length=6, default='S')
    id_usuario = models.ForeignKey(Usuarios, on_delete=models.CASCADE)

    def __str__(self):
        return self.nome
    
class AlunoEncarregado(models.Model):
    id_aluno = models.ForeignKey(aluno, on_delete=models.CASCADE)
    id_encarregado = models.ForeignKey(encarregado, on_delete=models.CASCADE)


class Notificacao(models.Model):
    
    status = models.CharField(max_length=50)
    mensagem = models.CharField(max_length=200)
    data = models.DateField(auto_now_add=True)
    mensagem_lida = models.CharField(max_length=5, default='N')

    def __str__(self):
        return self.status

class NotificacaoUsuario(models.Model):
    id_usuario = models.ForeignKey(Usuarios, on_delete=models.CASCADE)
    id_notificacao = models.ForeignKey(Notificacao, on_delete=models.CASCADE)


class HistoricoPagamento(models.Model):
    status = models.CharField(max_length=20)
    data = models.DateField(auto_now_add=True)
    mensagem = models.CharField(max_length=200)
    valor = models.DecimalField(max_digits=10, decimal_places=2)
    id_aluno = models.ForeignKey(aluno, on_delete=models.CASCADE)

    def __str__(self):
        return self.status

class BiEncarregado(models.Model):
    numero = models.CharField(max_length=20)
    registrado = models.CharField(max_length=5, default='N')
    id_aluno = models.ForeignKey(aluno, on_delete=models.CASCADE)

    def __str__(self):
        return self.numero 
