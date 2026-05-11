import { validarUsuario } from "../src/validarUsuario.js";
import assert from "node:assert";

describe("Testes de autenticação de login", () => {
  describe("Testes da função validarUsuario", () => {
    it('Deve retornar "Senha inválida" quando login informado é válido mas a senha esta incorreta', function () {
      const resultado = validarUsuario("barto@email.com", 789456);

      assert.equal(resultado, "Senha inválida");
    });

        it('Deve retornar "Login realizado com sucesso" quando email e senha fornecidos forem válidos', function () {
      const resultado = validarUsuario("eric@email.com", 12345);

      assert.equal(resultado, "Login realizado com sucesso");
    });

    it('Deve retornar "As credenciais expiraram" quando usário e senha informados forem válidos mas estiverem expirado', function () {
      const resultado = validarUsuario("teo@email.com", "123@senha");

      assert.equal(resultado, "As credenciais expiraram");
    });

    it('Deve retornar "Usuário não encontrado" quando email não for encontrado', function () {
      const resultado = validarUsuario("teste@email.com", 56789);

      assert.equal(resultado, "Usuário não encontrado");
    });
  });
});