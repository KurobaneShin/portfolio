---
title: Medir antes de otimizar: quando só tenho contagem, não tempo
description: Troquei N consultas por 1 no hiraishin, mas o repositório não tem benchmark. Contar trabalho prova que o código faz menos, não que ficou mais rápido.
date: 2026-12-03
tag: web
video: reel-pt.mp4
---

Troquei uma consulta por job por uma consulta só. E não tenho um tempo para mostrar.

No hiraishin, meu projeto open source em Go, o watch roda a cada tick. Para cada job ativo ele ia ao banco buscar a última tentativa. Com N jobs, eram N consultas por tick, o clássico N+1. Foi esse commit que eu quis olhar de perto.

## O que mudou

Agora uma única consulta devolve a última tentativa de todos os jobs, e o código usa um mapa por job. Onde havia N idas ao banco, passou a haver uma.

No escalonador o padrão era parecido. Cada provedor passava por busca linear em quatro listas: permitidos, negados, excluídos e preferidos. A ordenação ainda repetia a busca a cada comparação. Hoje são quatro conjuntos, montados uma vez por decisão.

Teve mais um ajuste. Job esperando cota só é reavaliado quando o último número do ledger muda. Se nada mudou, o tick ocioso faz um trabalho constante para esses jobs.

## A parte incômoda

O repositório não tem benchmark desse commit, e eu não vou inventar milissegundos.

O que eu tenho é contagem, e ela dá para conferir sem cronômetro. N consultas viraram 1. Um teste com 3 jobs garante que a consulta devolve uma tentativa por job, a mais recente (no caso do job_a, a de número 2, depois de um failover). Outro ponto do mesmo teste: o último número do ledger sobe 1 quando entra 1 evento.

## O que a contagem prova

Contar trabalho prova que o código faz menos. Não prova que ficou mais rápido. Tempo é outra medida, e essa eu não tenho.

Um chute meu, e é só chute: com poucos jobs a diferença provavelmente não aparece. Eu também não sei quantos jobs ativos existem em uso real, então não afirmo ganho prático. O que a mudança garante é outra coisa: o custo da consulta deixa de crescer junto com N.

## O que eu faço agora

- Quando tenho tempo medido, mostro o tempo.
- Quando não tenho, conto o trabalho que o código faz antes e depois.
- Escrevo um teste que trava o resultado, para a otimização não quebrar o comportamento.
- Digo em voz alta que não medi.

E você, mede o tempo ou conta o trabalho antes de mexer num loop?

Mais técnicas e casos no meu [site](https://kurobane.com.br/?lng=ptBR).
