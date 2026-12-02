---
title: Como levei uma produção montada no console para o Terraform
description: Na J. Veiga, coloquei sob Terraform uma produção criada no console: 18 imports, zero destroys, sem downtime. O raciocínio por trás da escolha.
date: 2026-12-04
tag: web
video: reel-pt.mp4
---
Coloquei sob Terraform uma produção montada no console: 18 imports, zero destroys, sem downtime. O número que mais me interessa nessa lista é o zero das destruições.

Na J. Veiga, a produção tinha sido criada clicando no console. Isso funciona, até o dia em que alguém precisa saber o que existe lá, refazer a estrutura em outro ambiente ou descobrir por que uma coisa mudou.

## O caminho limpo que destrói tudo

Reescrever tudo em Terraform e aplicar do zero parece o caminho limpo. Eu acho o mais perigoso.

O motivo está em como o Terraform trabalha. Aquilo que o código descreve vira recurso novo, e o que já está rodando é destruído. Em produção, isso se chama downtime.

## O que fiz no lugar

Fiz ao contrário. O recurso que já existe entra no state por import, e o código passa a descrever o que ele já é. Nada precisa ser recriado, porque o Terraform passa a enxergar como seu aquilo que já estava de pé.

O critério de sucesso foi um número só: o de destruições. Zero. Foram 18 imports, e nenhum deles custou um recurso que já rodava.

## Dá para conferir antes

O que mais me agrada nessa abordagem é que a conta pode ser conferida antes de acontecer. O Terraform mostra o que vai mudar antes de mudar. O console não mostra nada disso: o clique acontece, e você descobre o efeito depois.

Por isso o zero não foi um resultado de sorte para mim. Ele era a condição para seguir, e a ferramenta permite verificar isso antes de aplicar. Um critério que só se confirma depois do estrago vale pouco numa produção que não pode parar.

## O ganho que fica

O resultado final não rende uma captura de tela bonita. O que fica é que a próxima mudança de infraestrutura vira um diff revisado, em vez de um clique de alguém.

Isso responde as três perguntas do começo. Dá para saber o que existe, porque está no código. Dá para refazer em outro ambiente, porque o código descreve o que roda. E dá para entender por que algo mudou, porque a mudança passou por revisão.

## Uma pergunta para você

Qual parte da sua produção só existe porque alguém clicou no console um dia? Se você não sabe responder, esse é um bom lugar para começar a procurar.

Os casos que resolvi, com número, estão na [home do portfólio](https://kurobane.com.br/?lng=ptBR).
