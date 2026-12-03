# Forró da Garoa — site

Site estático (HTML + CSS), pronto para o GitHub Pages.

## Arquivos
- `index.html` — conteúdo do site (textos, links, fotos)
- `style.css` — visual (cores no topo do arquivo, em `:root`)
- `img/` — fotos e logo
- `.nojekyll` — avisa o GitHub Pages para publicar os arquivos como estão

## O que ainda falta preencher no `index.html`
Busque por `[` para achar todos:
- `[LIEN DRIVE]` — pasta de fotos de imprensa
- `[LIEN YOUTUBE]` (2x) — troque também o `href="#ecouter"` de cada vídeo pelo link do YouTube
- `[DATE]`, `[LIEU]`, `[VILLE]` — próximos bals
- `[@COMPTE]` — Instagram (troque também o `href="#contact"` pelo link do perfil)
- `#ritmo-brasil` — link do site do Ritmo Brasil
- `#rider` — o menu tem "Rider", mas a seção ainda não existe

## Publicar no GitHub Pages
1. Crie uma conta em github.com (ou uma organização chamada `forrodagaroa`).
2. Crie um repositório público. Se o nome for `forrodagaroa.github.io`, o site fica nesse endereço. Com outro nome, fica em `usuario.github.io/nome-do-repo`.
3. No repositório: **Add file → Upload files**, arraste todo o conteúdo desta pasta (não a pasta em si) e clique em **Commit changes**.
4. **Settings → Pages → Source: Deploy from a branch → Branch: main / (root) → Save**.
5. Em 1–2 minutos o endereço aparece no topo da página de Settings → Pages.

Para atualizar depois: edite o arquivo direto no GitHub (ícone de lápis) ou suba a nova versão por cima.
