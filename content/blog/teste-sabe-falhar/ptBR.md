---
title: Meu teste passou de primeira, e era o sinal de que estava errado
description: Um teste de arquitetura passou sem falhar, e a linha de depuração dele mostrava que devia ter falhado. O ciclo que eu uso agora para provar que um teste sabe falhar.
date: 2026-12-02
tag: web
video: reel-pt.mp4
---

Escrevi um teste de arquitetura que passou de primeira. Em vez de comemorar, olhei o que ele imprimia e vi que a própria linha de depuração dizia que ele devia ter falhado.

## O teste e o verde suspeito

O teste renderiza os manifests de infraestrutura e confere, campo por campo, se cada grupo de máquinas aceita o bloqueio que recebe. Rodei e deu verde.

Antes de confiar, fui ler a linha de depuração que ele escreve quando pula um caso. Ela dizia que o bloqueio existia, que ninguém o tolerava e que mesmo assim nada tinha sido barrado. Isso não fecha. Se o bloqueio está lá e ninguém o tolera, o teste tinha que falhar. A pista estava na saída do próprio teste, e eu só a vi porque fui ler em vez de seguir adiante com o verde.

## A causa

Era uma comparação de texto que não tratava maiúscula e minúscula. O teste pulava justamente o caso que ele existia para pegar. Um teste assim passa para sempre, e no CI um verde vazio parece igual a um verde de verdade.

## Fazer o teste falhar de propósito

Eu devia ter feito isso antes de confiar nele. O verde só diz alguma coisa quando o teste é capaz de ficar vermelho, e até ali eu não tinha visto isso acontecer. Injetei o defeito que o teste caça, com uma marca para reconhecer depois, e rodei esperando uma falha com a mensagem da causa certa.

Passou. O vazio estava no teste, e os manifests não tinham nada a ver com isso. Corrigi a comparação, injetei o defeito de novo e vi o teste falhar do jeito certo. Só então desfiz tudo e rodei a suíte inteira.

## O que eu faço agora

- Observo o caso pulado antes de aceitar o verde.
- Injeto o defeito com uma marca.
- Exijo que o teste falhe, e com a causa certa.
- Removo o defeito e confiro que não sobrou nada.
- Rodo a suíte inteira.

## O que eu aprendi

Prefiro esse ciclo a qualquer número de cobertura de linhas. Cobertura diz que a linha rodou, e não diz que o teste saberia reclamar se ela estivesse errada.

Um teste que nunca falhou ainda não provou nada. Agora, quando escrevo um teste novo, a primeira pergunta é se eu já o vi falhar.

E você: qual teste seu nunca falhou, e já tentou fazê-lo falhar? Mais casos e técnicas como esse estão na [home](https://kurobane.com.br/?lng=ptBR).
