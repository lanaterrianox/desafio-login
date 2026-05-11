const usuarios = [
  {
    id: 1,
    nome: "Eric",
    email: "eric@email.com",
    senha: 12345,
    expirado: false,
  },
  {
    id: 2,
    nome: "Barto",
    email: "barto@email.com",
    senha: 56789,
    expirado: false,
  },
  {
    id: 3,
    nome: "Teodoro",
    email: "teo@email.com",
    senha: "123@senha",
    expirado: true,
  },
];

export function validarUsuario(login, senha) {
  for (let usuario of usuarios) {
    if (usuario.email == login) {
      if (usuario.senha != senha) {
        return "Senha inválida";
      }
      if (usuario.expirado == true) {
        return "As credenciais expiraram";
      }
      return "Login realizado com sucesso";
    }
  }
  return "Usuário não encontrado";
}

