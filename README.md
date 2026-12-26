# Casa do Sentido — Psicanálise & Cultura

Projeto autoral demonstrativo de uma experiência institucional e editorial. Amplia a versão anterior do repositório mantendo a identidade Casa do Sentido, os conceitos dos três encontros, a biblioteca fictícia e os roteiros culturais. Não representa uma empresa, programação ou atendimento clínico real.

## Experiência

- Home editorial com arte geométrica original em CSS.
- Perspectiva, três palestras com detalhes, biblioteca com três cadernos e respectivos sumários, três programas culturais com roteiros individuais, perguntas frequentes.
- Planejador de encontro **fictício** com opções predefinidas de tema, formato, público, modalidade e tamanho do grupo. Calcula capacidade, número de sessões, tempo e programação, e exporta um TXT local. Não recebe nomes, contatos, dados de saúde ou qualquer texto pessoal, não usa APIs e não envia dados.
- Filtro de formações, navegação por hash (links diretos funcionam em hosting estático), recuperação de rota inválida, suporte aos antigos links por hash, menu responsivo, navegação por teclado e estados de foco.
- Capas e arte são ilustrações originais em CSS; nenhuma mídia legada é referenciada. As obras e programas são ilustrativos e não estão disponíveis para compra, reserva, certificação ou matrícula.

## Executar

Node 22+ e npm. As dependências mantêm o lockfile existente do Create React App.

```bash
npm ci
npm start
```

Testes e build:

```bash
CI=true npm test -- --watchAll=false --runInBand
CI=true npm run build
```

O build estático fica em `build/`, compatível com os projetos Vercel existentes. Não exige backend, banco, variáveis de ambiente ou configuração de serviços externos. Nenhum formulário coleta dados. Os demais arquivos históricos permanecem no repositório, sem importação pelo novo app.

## Arquitetura

- `src/App.js`: componentes e roteamento por hash, navegação e experiência responsiva.
- `src/data.js`: catálogo conceitual e funções puras do planejador (`buildPlan`, `planText`).
- `src/App.css` / `src/index.css`: linguagem visual e responsividade.
- `src/App.test.js`: testes de combinações, limites, fluxo do planejador, filtros e navegação.

O projeto é uma demonstração de software de natureza cultural e educacional, não aconselhamento médico ou psicológico, diagnóstico, tratamento, assistência clínica, formação profissional ou evento real.

## Estudos e acervo
O site integra três fichas teóricas, oito ensaios editoriais originais, oito referências bibliográficas clássicas e filtros de pesquisa. A seção sobre liberdade de consciência referencia o artigo 18 da Declaração Universal da ONU e distingue direitos de modelos psíquicos. Os cadernos anteriores são exemplos, não publicações reais. Nenhuma publicação foi atribuída a Marcos Galbiati sem confirmação bibliográfica.
