# Projeto: Conscientização e Suporte - TEA

## Descrição do Problema

No contexto da educação inclusiva e da conscientização sobre neurodivergências, observa-se uma carência de ferramentas acessíveis e rápidas que ilustrem de forma didática as diferenças entre os níveis de suporte do Transtorno do Espectro Autista (TEA). Muitas vezes, o público geral desconhece como as necessidades de adaptação de rotina, comunicação e terapias variam drasticamente entre os níveis 1, 2 e 3, dificultando a empatia e o entendimento sobre os cuidados adequados.

## Solução Proposta

Desenvolvimento de uma aplicação web educativa com Interface Gráfica de Usuário (GUI) focada na conscientização sobre o TEA. O sistema engloba um questionário ilustrativo de múltipla escolha focado em rotina, comunicação e comportamentos restritos, que calcula e deduz o nível de suporte necessário de forma hipotética. Abaixo da área de teste, a aplicação disponibiliza tabelas estruturadas e informativas com agendas de atividades, cuidados diários e terapias recomendadas, segmentadas claramente para os níveis 1, 2 e 3 do espectro.

> **Nota:** O sistema exibe um aviso claro de que é uma ferramenta educativa e não substitui um diagnóstico médico profissional.

## Público-Alvo

Educadores, estudantes de áreas da saúde, familiares e o público geral que buscam uma ferramenta interativa, simples e direta para compreender melhor os diferentes níveis de suporte no autismo e as práticas de cuidado correspondentes.

## Funcionalidades Principais

* **Questionário de Rastreio Ilustrativo:** Formulário interativo com perguntas sobre adaptação a mudanças, comunicação e comportamentos repetitivos.
* **Cálculo Lógico de Nível:** Processamento instantâneo das respostas do usuário para deduzir em qual nível de suporte os traços mais se enquadram (Desenvolvimento Típico/Traços Leves, Nível 1, Nível 2 ou Nível 3).
* **Feedback Visual Imediato:** Exibição do resultado do questionário na tela sem a necessidade de recarregar a página.
* **Painel Informativo de Cuidados:** Tabelas responsivas e estruturadas detalhando rotinas, abordagens sociais e recomendações terapêuticas para cada nível do TEA.
* **Validação Estática e Testes Automatizados:** Cobertura de testes na lógica de cálculo e análise de qualidade de código para garantir a robustez da aplicação.

## Tecnologias Utilizadas

* **HTML5** (Semântica estrutural e acessibilidade)
* **CSS3** (Estilização, interface limpa e responsividade básica)
* **Vanilla JavaScript** (Lógica de negócios, cálculos e manipulação do DOM)
* **Node.js e npm** (Gerenciamento de dependências para ambiente de desenvolvimento)
* **Jest** (Framework para testes unitários automatizados)
* **ESLint** (Ferramenta de análise estática de código/Linting)

## Instruções de Instalação

O sistema possui uma interface que opera nativamente no navegador, mas requer a instalação de dependências para testes e validação de código.

1. Certifique-se de ter o Node.js instalado em sua máquina.
2. Crie um diretório para o projeto e aloque os arquivos `package.json`, `.eslintrc.json`, `index.html`, `style.css`, `app.js` e `app.test.js`.
3. Navegue até o diretório do projeto via terminal.
4. Execute o comando `npm install` para baixar e instalar as dependências de desenvolvimento (Jest e ESLint).

## Instruções de Execução

1. Navegue até o diretório do projeto.
2. Para visualizar a Interface Gráfica, execute o arquivo `index.html` em um navegador web atualizado (dê um duplo clique no arquivo ou use a extensão Live Server em seu editor de código).

## Instruções de Teste

A aplicação engloba testes automatizados utilizando a biblioteca Jest para cobrir as regras de negócio do cálculo de níveis.

1. Abra o terminal no diretório raiz do projeto.
2. Execute o comando: `npm run test`
3. O Jest executará a suíte de testes contida em `app.test.js`, validando se as diferentes combinações de respostas retornam os níveis corretos de suporte.

## Avaliação de Qualidade de Código (Lint)

Para a verificação estática do código e garantia de padronização, a aplicação utiliza o ESLint configurado localmente.

1. Abra o terminal no diretório raiz do projeto.
2. Execute o comando: `npm run lint`
3. O script verificará os arquivos `app.js` e `app.test.js` com base nas regras estabelecidas no arquivo `.eslintrc.json` (como exigência de ponto e vírgula, aspas simples e prevenção de variáveis não utilizadas).

## Versão

8.0.0

## Autoria

Antonio Vinicius de Medeiros

## Detalhes Técnicos

* **Separação de Responsabilidades (Separation of Concerns):** Para garantir que o código seja testável via ferramentas automatizadas (Jest), a lógica matemática que calcula os pontos e define o nível de autismo (`calcularNivel`) foi rigorosamente separada da lógica de manipulação da Interface Gráfica (DOM). Isso permite arquitetura limpa e testes unitários precisos sem a necessidade de simular (mockar) eventos de tela inteira em cada teste.
* **Módulo Universal (UMD/CommonJS vs Browser):** O arquivo `app.js` utiliza condicionais estruturais (`if (typeof window !== 'undefined')` e `if (typeof module !== 'undefined')`). Isso soluciona o conflito de ecossistemas, permitindo que o exato mesmo arquivo seja carregado via tag `<script>` no navegador para interatividade, e ao mesmo tempo exportado via `module.exports` no ambiente Node.js para que o Jest possa consumi-lo e testá-lo.
* **Manipulação de Dados de Formulário:** A extração das respostas do usuário não depende de inúmeras buscas de IDs no DOM. Em vez disso, utiliza a API nativa `FormData` instanciada a partir do evento de `submit`. Isso coleta automaticamente os valores (`value`) dos botões do tipo `radio` baseados no atributo `name`, tornando o processamento de dados mais eficiente e escalável caso novas perguntas precisem ser adicionadas.
* **Prevenção de Recarregamento:** O evento de submissão do formulário possui o método `e.preventDefault()`, o que evita que o navegador faça um POST clássico e recarregue a página, simulando uma experiência fluida de Single Page Application (SPA) para mostrar o resultado dinamicamente na mesma tela.
## Requisitos
- Node.js e npm (para execução dos testes e lint).
- Um navegador web moderno.

## Instalação e Execução

1. **Instalar Dependências:**
   No diretório raiz do projeto, execute o comando para instalar Jest e ESLint:
   ```bash
   npm install
