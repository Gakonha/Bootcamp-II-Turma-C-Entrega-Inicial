const { calcularNivel } = require('./app.js');

describe('Testes de Lógica do Rastreio de TEA', () => {
    
    test('Deve retornar Desenvolvimento Típico para pontuação baixa (0, 0, 1)', () => {
        const resultado = calcularNivel('0', '0', '1');
        expect(resultado).toContain('Desenvolvimento Típico ou Traços Leves');
    });

    test('Deve retornar Nível 1 para pontuação média-baixa (1, 2, 1)', () => {
        const resultado = calcularNivel('1', '2', '1');
        expect(resultado).toContain('Nível 1');
    });

    test('Deve retornar Nível 2 para pontuação média-alta (2, 2, 2)', () => {
        const resultado = calcularNivel('2', '2', '2');
        expect(resultado).toContain('Nível 2');
    });

    test('Deve retornar Nível 3 para pontuação alta (3, 3, 3)', () => {
        const resultado = calcularNivel('3', '3', '3');
        expect(resultado).toContain('Nível 3');
    });

    test('O cálculo deve funcionar enviando números literais ou strings numéricas', () => {
        const resultado = calcularNivel(3, 2, 3);
        expect(resultado).toContain('Nível 3');
    });
});
