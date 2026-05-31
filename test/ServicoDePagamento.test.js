const assert = require('assert');
const ServicoDePagamento = require('../src/ServicoDePagamento');

describe('ServicoDePagamento', () => {
  let servico;

  beforeEach(() => {
    servico = new ServicoDePagamento();
  });

  describe('pagar', () => {
    it('deve armazenar um pagamento com categoria padrão quando valor for menor ou igual a 100', () => {
      servico.pagar('1234-5678-9012', 'Empresa A', 50);
      const pagamento = servico.consultarUltimoPagamento();
      assert.strictEqual(pagamento.categoria, 'padrão');
    });

    it('deve armazenar um pagamento com categoria cara quando valor for maior que 100', () => {
      servico.pagar('0987-7656-3475', 'Samar', 156.87);
      const pagamento = servico.consultarUltimoPagamento();
      assert.strictEqual(pagamento.categoria, 'cara');
    });

    it('deve armazenar corretamente os dados do pagamento', () => {
      servico.pagar('0987-7656-3475', 'Samar', 156.87);
      const pagamento = servico.consultarUltimoPagamento();
      assert.strictEqual(pagamento.codigoBarras, '0987-7656-3475');
      assert.strictEqual(pagamento.empresa, 'Samar');
      assert.strictEqual(pagamento.valor, 156.87);
    });
  });

  describe('consultarUltimoPagamento', () => {
    it('deve retornar o último pagamento realizado', () => {
      servico.pagar('1111-2222-3333', 'Empresa A', 50);
      servico.pagar('4444-5555-6666', 'Empresa B', 200);
      const pagamento = servico.consultarUltimoPagamento();
      assert.strictEqual(pagamento.empresa, 'Empresa B');
    });

    it('deve retornar undefined quando não houver pagamentos', () => {
      const pagamento = servico.consultarUltimoPagamento();
      assert.strictEqual(pagamento, undefined);
    });
  });
});
