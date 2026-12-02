---
title: Um job de 50 minutos que falhava 6 vezes em 17 dias
description: Dividi um job noturno longo em jobs duráveis que retomam só o que falhou. Minha opinião sobre por que falhar menos é meta frágil e o que dá para controlar.
date: 2026-12-02
tag: web
video: reel-pt.mp4
---

Um job noturno de 50 minutos falhava em 6 de 17 dias. Esse era o placar quando peguei o caso na J. Veiga, num data warehouse no BigQuery que integra três sistemas da empresa.

O job era um só, longo. Eu o dividi em jobs duráveis, com DBOS, que retomam só o que falhou.

## O número que importa

Seis falhas em dezessete dias é muita falha para um job que roda toda noite. A reação natural é tentar fazer ele falhar menos: corrigir o que quebrou, reforçar o que parece frágil, torcer para a próxima semana ser melhor.
## Falhar menos é meta frágil

Minha opinião: em job longo, perseguir "falhar menos" é uma meta frágil. Um dia ele cai. Pode ser por qualquer motivo, e a lista de motivos possíveis não acaba.

O que você controla é o preço da queda.

Pense num job único e longo. Se ele cai logo no início, você perdeu pouco. Se cai perto do fim, você perdeu quase tudo, porque o caminho comum é recomeçar do começo. Quanto mais perto do fim ele cai, mais trabalho se refaz.

Isso vale para qualquer job monolítico, não é o relato de cada uma das seis quedas.

## O que eu fiz

Dividi o job em jobs duráveis. Cada um fica registrado, e se um deles falha, só ele roda de novo. Os que já terminaram não precisam repetir o trabalho.

O efeito é que a recuperação fica automática e retoma só o que falhou.

## Como o caso aparece no portfólio

A frase resumida no portfólio é: de 6 falhas em 17 dias para recuperação automática.

Repare que ela não promete zero falhas. Ele ainda pode cair. O que mudou é o que acontece depois da queda.

## Uma pergunta para você

Quando um job longo seu falha, ele recomeça do zero ou de onde parou?

Se a resposta for "do zero", vale olhar quanto trabalho se perde na pior hora possível para ele cair. O caso completo está no portfólio, em [kurobane.com.br](https://kurobane.com.br/?lng=ptBR).
