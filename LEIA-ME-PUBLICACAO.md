# Publicação da Fundação Resenha

Os dossiês, relatos, crônicas e suas relações continuam nos arquivos JavaScript de autoria. `arquivo-fonte.html` carrega essas fontes em ordem e serve como ambiente de edição. O `index.html` é uma saída gerada: não acrescente scripts de dossiê nele.

## Atualizar e publicar

1. Edite o arquivo do personagem ou da história e atualize os registros e contadores nas fontes como antes. A estrutura comum do terminal está em `arquivo-fonte.html`.
2. Instale as dependências de compilação com `npm ci` e `python -m pip install Pillow==13.0.0`. Em Linux, instale o navegador com `npx playwright install --with-deps chromium`. Em Windows, a compilação usa o Edge instalado.
3. Rode `python scripts/optimize-images.py` e depois `npm run build`.
4. Sirva `_site/` por HTTP para conferir a versão pública, ou a raiz do projeto para comparar com `arquivo-fonte.html`.
5. O envio à branch `main` executa esses mesmos passos no GitHub Actions e publica `_site/` no GitHub Pages.

## Saídas geradas

- O panorama vem pronto no HTML; não baixa o arquivo de dossiês ao abrir.
- `pages/*.json` contém uma página por arquivo, com nomes derivados do conteúdo. O navegador busca somente a página aberta e mantém até doze em memória.
- `site-manifest.json` preserva as rotas e a leitura por arcos. `search-index.json` contém títulos, números e resumos curtos, carregados quando a busca é usada. Não inclui os anexos reservados de Corte Seco nem as conversas mentais privadas do SCP-4824.
- `site-bindings.js` é gerado a partir das funções de filtros e capítulos nas fontes. `site.js` mantém a navegação e as demais interações leves.
- Os PNGs originais e os scripts antigos continuam disponíveis nos seus endereços públicos para compatibilidade com páginas em cache. `assets/optimized/` contém as cópias WebP de leitura, e a compilação troca as referências das páginas novas. As plantas recebem qualidade e resolução maiores que as fotografias. Disponibilizar os originais não os faz baixar na abertura nova.
- Imagens recebem dimensões conhecidas para reservar espaço antes do carregamento. A ampliação e as plantas SVG continuam disponíveis.
- `compartilhar.jpg` e `favicon.svg` são os recursos de identidade. A prévia social é geral: serviços de compartilhamento normalmente não distinguem rotas após `#`.

As pastas geradas e `node_modules/` são ignoradas pelo Git. Se uma fonte mudar, compile novamente; editar uma saída gerada será sobrescrito na publicação seguinte.

## Entrada e navegação

`entrada-guiada.js/css` define a abertura de primeira visita, a apresentação curta, Histórias, o glossário e a organização em sete áreas, incluindo a DEB como acesso próprio. Os quatro passos ficam em `firstVisitSteps`; `?visita=1..4` informa a etapa atual sem salvar progresso. O panorama de acompanhamento permanece na rota `#plantao`. Os textos dos dossiês e das crônicas continuam em suas fontes de autoria. A barra de acompanhamento do percurso é aplicada por `site.js` a partir do manifesto.

A compilação consulta o manifesto público anterior e preserva seus arquivos de páginas para leitores com abas abertas. Essa etapa exige conexão com a publicação existente. O cliente também consulta um manifesto novo ao encontrar uma página antiga indisponível.
