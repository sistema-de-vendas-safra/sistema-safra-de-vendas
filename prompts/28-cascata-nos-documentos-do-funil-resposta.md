# 28 · Resposta · a cascata nos documentos do funil

Feito em 05/12/2026, no Claude Code online, no branch claude/sleepy-sagan-mgaosk, sobre a main com o pull request #12. Pedido: prompts/28-cascata-nos-documentos-do-funil.md. **Nada mudou no que está no ar:** a página do quiz (v19, f3410d86), o garçom, o banco e a planilha ficam como estão. Só mudaram descrições. Nenhuma chave, nenhum dado pessoal, nada em fontes/.

## 1. As suas respostas 1 a 3 (commit 28.1)

- **decisoes 20 para 21:** na #134, entre quem não é qualificado, primeiro quem disse "Sim" na conversa, depois pela nota, maior primeiro (resposta 1); e a sua decisão sobre a Call (resposta 2): quem não é qualificado não marca com o Júnior, e o time conversa com ele pelo WhatsApp.
- **lead-score 8 para 9:** as duas respostas, nas suas palavras, com a sua data.
- **planilha-sdr.md 4 para 5:** a ordem nova, a Call decidida e as onze colunas da aba respostas (resposta 3).

## 2. A cascata (resposta 4, commit 28.2)

O mesmo critério da planilha-sdr.md v5: a porta é o critério de qualificação (#132); todos com aceite entram na planilha desde 03/12/2026, 12h40 UTC (#134); o SDR chama primeiro os qualificados, depois quem não é qualificado (primeiro quem disse "Sim", depois pela nota); quem não é qualificado não marca a Call e conversa com o time pelo WhatsApp. Mudanças cirúrgicas: só o que dependia do caminho do fim e da fila.

| Documento | Versão | O que mudou |
|---|---|---|
| funis/funil-01/funil.md | 5 para 6 | Caminho do lead (itens 2 e 3 e a nutrição), Caminho do dado (item 4: todos desde o corte), a Porta de qualificação (a tabela por qualificado e faixa, com a linha de quem não é qualificado) e a ordem da fila; estágio pré-qualificado e estado nutrição; a pendência do lead score como nota que ordena, e não mais como porta. A sua data voltou para pendente (sentido mudou, nas minhas palavras) |
| funis/funil-01/roteiros-sdr.md | 2 para 3 | "Antes de qualquer contato" olha o qualificado e o clique; a faixa B vale também para a C e para o eliminatório só pelo valor médio; "Quem caiu nos eliminatórios" vira "Quem não é qualificado", com a sua decisão, o que ele leu no quiz, **duas primeiras mensagens de WhatsApp (proposta)** e a fala de quando a conversa chega à Call (a proposta 15.12, que já existia). A sua data voltou para pendente |
| dados/planta/planta.md | 6 para 7 | Quem a planilha lê e "O que sai do banco": o que a migração 007 v2 já faz (todos desde o corte; antes, só A e B; o "respostas a confirmar" também na C e no eliminatório); o campo qualificado cita a #132 e a página v18, e não mais o conflito-16 |
| entregas/quizzes/quiz-01/copy.md | 7 para 8 | Os finais (seção 10) saem do bloqueio do conflito-16 e seguem a #132; entra a 10.1b, a conversa de quem não se qualificou, com os textos da opção b **como estão no ar** (nenhum texto novo); a nota do "Tenho interesse" fica uma só |
| entregas/quizzes/quiz-01/briefing.md | 5 para 6 | Objetivo, Público, "O que está em conflito", Finais e Bloqueios: o conflito-16 sai, porque foi resolvido; a tabela Finais fica com uma coluna só de quem cai em cada caminho |

**Desatualizados.** Os cinco continuam marcados: dependem de outras bases que seguem marcadas (nucleo/regras/versionamento.md: um documento só sai da marca quando nenhuma das bases dele estiver marcada), e no briefing, na planta e na copy só a parte do caminho do fim foi revista. Os dependentes deles (a página do quiz e o README dela, a política, as landings, a pauta, o garçom, o banco) já estavam marcados; nada foi tocado neles.

**Conferências:** nenhum travessão nos arquivos mudados; nenhum fato copiado (o corte é citado como ficha-de-fatos#criterio-de-qualificacao); nada sobre a colocação manual de leads.

## 3. O que você faz agora

Nada no ar. A parte C do APLICAR-27 fica para amanhã, como você disse, quando chegarem os primeiros leads (a consulta C1 está no APLICAR-27 v2, a partir de 2026-12-05 22:56:03 UTC). O merge do pull request deste pedido é seu.

## Perguntas para o Otávio

1. **Os textos do funil.md v6 e do roteiros-sdr.md v3.** A sua aprovação era de 18/11 (funil) e 09/11 (roteiros); como o sentido mudou nas minhas palavras, as duas datas voltaram para pendente.
   - O que foi feito: otavio: pendente nos dois; o status continua pendente-aprovacao, com o Júnior e o Euclides.
   - Recomendação: ler a Porta de qualificação do funil.md e a seção "Quem não é qualificado" do roteiros-sdr.md e aprovar.
   - Se decidir diferente: mudam só esses dois textos. Nada no ar.
2. **A primeira mensagem de WhatsApp para quem não é qualificado, e o roteiro da conversa.** Você decidiu que o time conversa pelo WhatsApp, mas não há texto. Escrevi duas primeiras mensagens: uma para quem disse "Sim, eu quero" e outra para os demais. O que o time diz depois ficou {{a definir: roteiro da conversa com quem não é qualificado}}: não inventei o que a conversa oferece.
   - O que foi feito: as duas mensagens como proposta, no roteiros-sdr.md, e a pendência na tabela do documento.
   - Recomendação: aprovar as duas mensagens; para o roteiro, me dizer o que o time oferece nessa conversa (por exemplo, olhar com ele a etapa mais fraca do diagnóstico), e eu escrevo a proposta num pedido próprio.
   - Se decidir diferente: muda só o roteiros-sdr.md. Nada no ar.
3. **A copy do quiz está atrás da página em outros pontos.** Desde a página v16, o texto no ar mudou em lugares que a copy não acompanhou (por exemplo, a pergunta da conversa do qualificado e o fim do relatório só com o convite do WhatsApp).
   - O que foi feito: só os finais e a 10.1b, como o pedido manda; uma nota no topo da copy v8 avisa que ela está atrás da página e que o texto no ar está na página e no README dela.
   - Recomendação: um pedido próprio para alinhar a copy à página v19, sem mexer no ar, com a página como verdade do que está publicado.
   - Se decidir diferente: a copy fica como registro, com a nota, e a página e o README dela valem como o texto no ar.
4. **Uma linha da planilha-sdr.md v5 ficou atrás.** Na lista de estágios, "pré-qualificado" ainda diz "faixa A, ou faixa B depois da confirmação do SDR", sem a faixa C e o eliminatório só pelo valor médio, que a #132 pôs no caminho da B (o funil.md v6 já diz assim).
   - O que foi feito: nada, para não subir a planilha-sdr.md de novo no mesmo dia; ficou como pendência no log.md.
   - Recomendação: corrigir na próxima versão da planilha-sdr.md, como forma, porque a própria ordem da fila do documento já segue a #132.
   - Se decidir diferente: nada muda no ar nem na planilha. É só a descrição.
