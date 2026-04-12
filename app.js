// Lógica de cálculo (separada para ser testável)
function calcularNivel(q1, q2, q3) {
    const pontuacao = parseInt(q1) + parseInt(q2) + parseInt(q3);
    
    if (pontuacao <= 2) {
        return 'Resultado Sugestivo: Desenvolvimento Típico ou Traços Leves (Não indica necessariamente TEA).';
    } else if (pontuacao <= 5) {
        return 'Resultado Sugestivo: TEA Nível 1 (Necessita de suporte).';
    } else if (pontuacao <= 7) {
        return 'Resultado Sugestivo: TEA Nível 2 (Necessita de suporte substancial).';
    } else {
        return 'Resultado Sugestivo: TEA Nível 3 (Necessita de suporte muito substancial).';
    }
}

// Manipulação do DOM
if (typeof window !== 'undefined') {
    document.addEventListener('DOMContentLoaded', () => {
        const form = document.getElementById('quiz-form');
        const resultadoDiv = document.getElementById('resultado');

        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                
                const formData = new FormData(form);
                const q1 = formData.get('q1');
                const q2 = formData.get('q2');
                const q3 = formData.get('q3');

                const resultado = calcularNivel(q1, q2, q3);
                
                resultadoDiv.textContent = resultado;
                resultadoDiv.classList.remove('hidden');
            });
        }
    });
}

// Exportando para o Jest
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { calcularNivel };
}
