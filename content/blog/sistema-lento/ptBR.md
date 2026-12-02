---
title: O que eu olho primeiro num sistema lento
description: Antes de mexer em qualquer linha, descubro onde o tempo vai. Dois casos: um gargalo no CMS e um cache que só existia no cabeçalho.
date: 2026-12-04
tag: web
video: reel-pt.mp4
---
Quando alguém me diz que o sistema está lento, a primeira coisa que faço é não mexer em linha nenhuma. Antes disso, descubro onde o tempo realmente vai.

Isso é opinião minha, e ela vem de dois casos.

## O gargalo estava no CMS

Numa plataforma de saúde, a suíte de testes e2e ficou 20 vezes mais rápida: 256 testes em cerca de 115 segundos.

O que decidiu o resultado foi descobrir que o gargalo estava no CMS, o Strapi, e não no Next.js. Quem otimizasse o front teria feito um belo trabalho, e a suíte continuaria esperando o mesmo CMS.

Por isso eu não parto de uma hipótese sobre qual camada é a culpada. Descubro em qual camada o tempo vai e só depois decido onde mexer. Medir primeiro mudou o lugar onde eu fui trabalhar.

Sem essa etapa, o esforço vai para a parte que parece lenta, não para a parte que de fato pesa.

## O cache que só existia no cabeçalho

O segundo caso eu aprendi preparando um app para a Cloudflare.

Uma resposta de Worker com cabeçalho de cache não entra no cache da borda sozinha. O cache do próprio Worker precisa estar ligado. O cabeçalho diz o que a resposta aceita, mas quem decide o que a borda guarda é a configuração do cache.

Quem confia no cabeçalho acha que tem cache. Quem olha o que a borda de fato serve vê que não tem. Essa é a conclusão que eu tiro do caso: procuro o que a borda de fato serve, em vez de assumir.

## O que eu faço agora

Depois de saber onde o tempo vai, sigo o mesmo método que uso para começar uma consultoria:

- escolho a métrica que dói;
- anoto o ponto de partida;
- só então escrevo a meta.

A ordem importa. Sem número antes, ninguém sabe se melhorou. Uma meta escrita antes do ponto de partida não tem como ser conferida depois.

## Para fechar

Se o seu sistema está lento e você quer que eu dê uma olhada, o contato está no [meu site](https://kurobane.com.br/?lng=ptBR).

E uma pergunta que vale para qualquer time: qual parte do seu sistema você ainda não mediu?
