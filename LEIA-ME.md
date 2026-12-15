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

Crie um arquivo em `_posts/` com o nome `AAAA-MM-DD-titulo-do-post.md`, começando assim:

```
---
title: "Título do post"
resumo: "Uma ou duas frases que aparecem na lista de posts."
temas: [IA, Carreira]
capa: /assets/img/nome-da-imagem.png   # opcional
---

Texto do post em Markdown.
```

Imagens vão em `assets/img/`. O site atualiza sozinho alguns minutos depois do commit.

## Contatos

Instagram, LinkedIn e WhatsApp ficam em `_config.yml`, na parte `links`. O WhatsApp só aparece se os dois campos estiverem preenchidos.
