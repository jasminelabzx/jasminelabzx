# Site jasminelabz.com

Site estático feito com Jekyll, que o GitHub Pages monta sozinho e de graça. Você paga só o domínio.

## Colocar no ar (uma vez só)

1. Crie uma conta grátis em github.com.
2. Crie um repositório **público** chamado `jasminelabz` (botão New, sem marcar README).
3. Suba os arquivos desta pasta: "uploading an existing file", arraste tudo o que está dentro da pasta (inclusive as pastas `_layouts`, `_includes`, `_posts`) e clique em Commit changes.
4. No repositório: Settings > Pages > Source "Deploy from a branch", branch `main`, pasta `/ (root)`, Save.
5. Na mesma tela, em Custom domain, digite `jasminelabz.com` e clique em Save.
6. Na GoDaddy (Meus produtos > jasminelabz.com > DNS):
   - Apague o registro A de nome `@` que já existe.
   - Crie 4 registros A, nome `@`, apontando para 185.199.108.153, 185.199.109.153, 185.199.110.153 e 185.199.111.153.
   - Edite o CNAME de nome `www` para apontar para `SEU-USUARIO.github.io`.
7. Espere o DNS propagar (minutos a algumas horas) e marque "Enforce HTTPS" em Settings > Pages.

## Publicar um post novo

No GitHub: Add file > Create new file. No nome, escreva `_posts/AAAA-MM-DD-palavras-do-endereco.md` (as palavras viram o endereço: jasminelabz.com/posts/palavras-do-endereco/). Comece assim:

```
---
layout: post
title: "Título curto para o Google (até uns 50 caracteres)"
titulo: "Título completo que aparece no topo do post"
description: "Uma frase de até uns 155 caracteres que aparece no Google."
resumo: "Uma ou duas frases que aparecem na lista de posts."
temas: [IA, Direito]
capa: /assets/img/nome-da-imagem.png   # opcional
image: /assets/img/nome-da-imagem.png  # opcional, imagem do link compartilhado
---

Texto do post em Markdown. Subtítulos começam com ##.
```

Clique em Commit changes. O site atualiza sozinho alguns minutos depois. A data do nome não pode ser no futuro, senão o post não aparece até chegar o dia.

Imagens vão em `assets/img/` (Add file > Upload files dentro dessa pasta).

## Google e respostas de IA

O site já gera sozinho: `sitemap.xml` (lista de páginas para o Google), `robots.txt`, `llms.txt` (resumo para IAs), título e descrição de cada página e os dados estruturados (quem é a autora e cada artigo).

## Contatos

WhatsApp, e-mail, LinkedIn e Instagram ficam em `_config.yml`, na parte `links`. Cada um só aparece se estiver preenchido. Para mostrar o e-mail, escreva o endereço entre as aspas de `email: ""`.

## Nome escrito à mão

O nome (no topo da página e na barra do menu) está em desenho (SVG), não em arquivo de fonte: `_includes/nome/herr.html`, feito com a fonte Herr Von Muellerhoff (licença livre OFL).

## Página única

Tudo fica no `index.html`, uma seção embaixo da outra. O menu rola até cada seção. Só os posts têm página própria (`/posts/`).
