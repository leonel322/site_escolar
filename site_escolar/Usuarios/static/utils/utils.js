export function verificarDados(email, senha){
    if (email.length === 0){
    console.log("o email esta vazio")
    return false;
  }
  if (senha.length === 0){
    console.log("a senha esta vazia");
    return false;
  }

  return true
}