# Forró da Garoa — site

Site oficial do **Forró da Garoa**, bal de forró pé de serra em Nantes.

🌐 **No ar em:** https://lkaucz.github.io/forrodagaroa/

Site estático feito em HTML, CSS e um pouco de JavaScript, sem framework e sem etapa de build. Ele é publicado automaticamente pelo **GitHub Pages**: cada alteração enviada para a branch `main` aparece no site em 1–2 minutos.

---

## 📁 Estrutura

```
index.html      → conteúdo: textos, links, fotos e vídeos
style.css       → visual: cores, fontes, tamanhos, animações
script.js       → interações: surgir ao rolar, sons dos instrumentos, botão Copier, vídeos dos músicos, player do YouTube
img/            → fotos e logos
video/          → vídeos curtos dos músicos (sem som)
audio/          → sons dos instrumentos (triângulo, zabumba, sanfona)
jeu/            → minijogo « Forró da Garoa — Desvia! » (cópia do repositório forrodagaroa_game)
.nojekyll       → faz o GitHub Pages publicar os arquivos como estão
```

> **Atualizar o minijogo:** o código-fonte fica no repositório [forrodagaroa_game](https://github.com/lkaucz/forrodagaroa_game). Depois de gerar o `index.html` lá, copie-o por cima de `jeu/index.html` aqui — os dois arquivos devem ficar idênticos.

### Seções do `index.html`

Cada seção começa com um comentário. Use **Ctrl+F** para encontrar:

| Comentário | O que tem |
|---|---|
| `EN-TÊTE` | logo e menu |
| `OUVERTURE` | título principal, foto do topo e instrumentos em xilogravura |
| `BANDEAU CHIFFRES` | faixa terracota (Bal forró · Tout public · Musique brésilienne) |
| `LE BAL` | descrição do grupo, repertório e ritmos |
| `MUSICIENS` | cards dos músicos (foto + vídeo) |
| `PHOTOS` | galeria |
| `ÉCOUTER & VOIR` | vídeos do YouTube e próximos bals |
| `MINI-JEU` | o minijogo em pixel art (janela com o jogo da pasta `jeu/`) |
| `CONTACT` | e-mail, Instagram, Facebook e rodapé |

---

## ✏️ Como editar

### Pelo GitHub (mais simples)
1. Abra o arquivo (ex.: `index.html`) e clique no lápis ✏️.
2. Use **Ctrl+F** para achar o trecho.
3. Faça a mudança e clique em **Commit changes**.

### Mudanças comuns

**Texto:** troque só o que está entre as tags, por exemplo `<p>texto aqui</p>`.

**Link:** troque o endereço no `href="..."`. Para abrir numa nova guia, acrescente `target="_blank" rel="noopener"`.

**Foto:** suba a imagem nova em `img/` (**Add file → Upload files**).
- Com o **mesmo nome** da antiga, ela substitui a anterior. Aumente também o número de versão no HTML (ex.: `seba-sanfona.jpg?v=2` → `?v=3`), senão quem já visitou o site continua vendo a foto antiga.
- Tamanho recomendado para os músicos: **900 × 1200 px** (formato 3:4), em JPG com menos de 300 KB.

**Cores:** ficam todas no topo do `style.css`, dentro de `:root`:
```css
--accent: #A94A2B;    /* terracota */
--vert: #2F4A3A;      /* verde */
--moutarde: #E5AE45;  /* mostarda */
--creme: #F4E7D0;     /* fundo */
--texte: #2B1A12;     /* texto */
```

### ⚠️ Cache do navegador
Sempre que mudar o `style.css`, aumente a versão no `<head>` do `index.html`:
```html
<link rel="stylesheet" href="style.css?v=2026-12-04b">
```
Sem isso, o navegador de quem já visitou pode misturar HTML novo com CSS antigo, e o layout quebra.

O mesmo vale para o `script.js`: ao mudar, aumente a versão na linha do fim do `index.html`:
```html
<script src="script.js?v=2026-12-12"></script>
```

---

## 🎬 Vídeos dos músicos

- **Computador:** o vídeo toca ao passar o mouse sobre o card e para ao tirar o mouse.
- **Celular:** o vídeo toca sozinho quando o card aparece na tela e para quando sai.
- Os vídeos são **sem som**, porque os navegadores bloqueiam vídeo com som que começa sozinho.
- Se o vídeo não carregar, ou se o celular estiver em modo economia de bateria, aparece a foto normalmente.

**Para adicionar ou trocar um vídeo:**
1. Prepare um clipe de 5–10 s, sem som, em **3:4**, 540 × 720 px, MP4 (H.264), com até ~1,5 MB. Com o [ffmpeg](https://ffmpeg.org):
   ```bash
   ffmpeg -i original.mp4 -an -vf "crop=1080:1440:0:240,scale=540:720" \
     -c:v libx264 -crf 27 -pix_fmt yuv420p -movflags +faststart video/nome.mp4
   ```
   O `240` controla a altura do recorte: quanto maior o número, mais para baixo.
2. Suba o arquivo em `video/`.
3. No card do músico, dentro de `<div class="midia">`, logo abaixo da `<img>`, acrescente:
   ```html
   <video class="video-artiste" muted loop playsinline preload="none" aria-hidden="true"><source src="video/nome.mp4" type="video/mp4"></video>
   ```

---

## ✨ Elementos interativos

| Elemento | Onde | Comportamento |
|---|---|---|
| Surgir ao rolar | seções com a classe `revelar` | o elemento aparece suavemente ao entrar na tela |
| Instrumentos | abaixo da foto do topo | clique: toca o som e anima — o triângulo balança, a zabumba treme, a sanfona fecha e abre |
| Vídeos | cards dos músicos | veja acima |
| Botão **Copier** | contato | copia o e-mail com um clique |
| Folhas e sol | ao redor das fotos | balançam e flutuam suavemente |

Para fazer outro elemento surgir ao rolar, acrescente `class="revelar"` nele.

**Sons dos instrumentos:** ficam em `audio/` (MP3 mono, ~1 s, ~20 KB). Foram tirados de vídeos da banda com separação de faixas. Para trocar um som, suba um MP3 novo com o **mesmo nome** (`triangulo.mp3`, `zabumba.mp3` ou `sanfona.mp3`). A ligação entre cada ícone e o seu som está na lista `sons`, dentro da função `instrumentos` do `script.js`.

**Acessibilidade:** quem ativa "reduzir movimento" no sistema não vê as animações (regra `prefers-reduced-motion` no fim do `style.css`). Esse bloco deve continuar **sempre no final** do arquivo.

---

## 📊 Visitas

O site conta as visitas com o **GoatCounter**, que não usa cookies e por isso dispensa o aviso de cookies. Para ver os números, entre no painel: **https://forrodagaroa.goatcounter.com**. A linha do contador fica no fim do `index.html`, logo antes de `</body>`.

---

## 📋 Pendências

- [ ] Link das fotos de imprensa (Drive): está **comentado** no `index.html`, na seção `PHOTOS`. Para ativar, apague o `<!--` e o `-->` em volta e troque `ENDERECO_DO_DRIVE` pelo link da pasta
- [ ] Vídeo do **Léo Corrêa** (rabeca)

---

## 🧪 Testar no computador antes de publicar

Com o [VS Code](https://code.visualstudio.com), instale a extensão **Live Server**, abra a pasta e clique em **Go Live**. O site abre no navegador e atualiza a cada vez que você salva.

Ou, no terminal, dentro da pasta:
```bash
python3 -m http.server
```
e abra http://localhost:8000

---

## ↩️ Desfazer uma alteração

Todas as versões ficam salvas em **Code → Commits**. Para voltar atrás, abra o commit, copie o conteúdo antigo do arquivo e salve por cima. Ou peça ajuda a alguém com git (`git revert <commit>`).
