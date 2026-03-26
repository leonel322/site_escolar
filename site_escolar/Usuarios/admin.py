from django.contrib import admin
from .models import encarregado

@admin.register(encarregado)
class EncarregadoAdmin(admin.ModelAdmin):
    list_display = ['id', 'nome', 'senha', 'tipo_relacao', 'BI', 'telefone', 'email']
    search_fields = ['id', 'nome']

# Register your models here.
