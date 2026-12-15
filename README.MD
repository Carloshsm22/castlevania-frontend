# Castlevania Netflix — Crônicas de Valáquia

## Sobre
- Tema: Série animada *Castlevania* da Netflix (história, personagens, bestiário e espaço interativo de fãs).
- Público: Fãs da série e da franquia *Castlevania* interessados em resumo da trama, personagens, criaturas e envio de sugestões.
- Objetivo: Apresentar um site estático temático organizado em múltiplas páginas com troca de temas visuais, busca instantânea, detalhes expansíveis nos cards e formulário interativo com validação.

## Planejamento
- Esboço do layout: docs/esboco.png
- Paleta: #7B0D12 (principal), #B82F25 (secundária), #2A1411 (fundo), #F5EAE4 (texto) — e tema Nocturne em #0C2033 / #2C76B3 / #091827 / #EAF4FA
- Tipografia: títulos em Cinzel; textos em Inter
- Visual: CSS puro, porque permitiu controlar variáveis de tema, proporção compacta dos cards e layout responsivo com Flexbox e CSS Grid sem dependências externas.

## Tecnologias
HTML, CSS, JavaScript

## Funcionalidades em JavaScript (e onde testar)
1. Validação do formulário: seção Sobre (`sobre.html` ou `#sobre` no `index.html`), enviar com campos vazios ou e-mail inválido
2. Mensagem de agradecimento com o nome: seção Sobre (`sobre.html` ou `#sobre` no `index.html`), enviar preenchido
3. Alternância de tema com persistência (`localStorage`) e busca/detalhes nos cards: cabeçalho (botão de tema) e seções Personagens / Bestiário, digitando na busca ou clicando em "Detalhes"

## Como abrir
Descompacte o .zip e abra o arquivo index.html no navegador.

## Créditos e apoio
- Imagens: Artes de personagens e criaturas de *Castlevania* utilizadas no projeto acadêmico (`img/`)
- Fontes: Google Fonts (`Cinzel` e `Inter`)
- Apoio usado: Documentação de referência HTML/CSS/JS e apoio de IA(exclusivamente Gemini) para estruturação, revisão de código e ajustes de layout

## Links (opcional)
- Repositório no GitHub: [https://github.com/Carloshsm22/castlevania-frontend]
