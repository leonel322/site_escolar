import utils

def main():
    
    while True:
        variavel_teste = input("digite o seu email: ")
        #confirma = input("confirme a senha")
        if variavel_teste == "sair":
            break
        resultado = utils.verificar_email_usuario(variavel_teste)
    
        print(resultado)
    
if __name__ == '__main__':
    main()


