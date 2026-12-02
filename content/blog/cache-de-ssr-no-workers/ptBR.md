---
title: Header de cache no SSR não basta no Cloudflare Workers
description: Achei que Cache-Control na resposta do SSR bastava para a Cloudflare guardar o HTML. Fui conferir na documentação e a história é outra.
date: 2026-12-03
tag: web
video: reel-pt.mp4
---
Eu achava que mandar Cache-Control na resposta do SSR bastava para a Cloudflare guardar o HTML. A documentação não sustenta isso.

## A suposição

Eu preparava o deploy de um app de exemplo, o Raceday, que usa TanStack Start em Cloudflare Workers. Minha ideia era simples: o Worker gera o HTML, devolve com o header de cache, e a CDN faz o resto.

Antes de confiar nessa ideia, fui ler a documentação.

## O que a documentação diz

Primeiro, a CDN não cacheia HTML nem JSON por padrão. Ela decide pela extensão do arquivo, e o tipo do conteúdo não entra nessa conta.

Segundo, a resposta que um Worker gera só entra em cache se você ligar o cache do próprio Worker, na configuração do deploy. Com ele ligado, a cacheabilidade vem dos headers que o Worker devolve, e o cache é consultado antes de o Worker rodar.

Terceiro, nenhuma configuração de cache da zona, como Cache Rules ou Page Rules, se aplica a esse cache.

Existe ainda a Cache API, que é outro mecanismo, independente. Ela é explícita, você chama `cache.put`, e funciona por data center.

## Metade do contrato

O header diz como a resposta pode ser guardada. Ligar o cache é o pedido para guardá-la. Sem o pedido, o servidor renderiza o mesmo HTML a cada visita, com o header certo e sem efeito nenhum.

O que mais me incomoda é que isso falha em silêncio. A página abre, nada quebra, e só o custo de cada pedido sobe. Olhar o código não mostra o problema. O que mostra é o cabeçalho `cf-cache-status` na resposta, que pode vir como DYNAMIC quando não há cache.

## O que eu faço agora

- Ligo o cache do Worker na configuração do deploy, e não conto só com o header.
- Olho o `cf-cache-status` do HTML na resposta, em vez de assumir que o código está certo.
- Não espero que uma regra de cache da zona resolva o cache do Worker.

## O que ficou em aberto

Eu li a documentação, mas ainda não medi o `cf-cache-status` no Raceday. Este texto conta o que a documentação diz, não uma medição minha. A documentação também não diz se uma Cache Rule cacheia a resposta de um Worker em rota de zona, então não afirmo nada sobre esse caso.

Você já olhou o `cf-cache-status` do HTML do seu SSR em produção?

Mais casos e técnicas na [página inicial](https://kurobane.com.br/?lng=ptBR).
