---
id: aviso-de-cookies
versao: 5
status: decidido
aprovado_por:
  otavio: 2026-12-06
depende_de:
  - id: politica-de-privacidade
    versao: 7
  - id: decisoes
    versao: 22
desatualizado: true
---

# Aviso de cookies · o aceite no clique

## Para a equipe (não vai para a página)

**Desde a v5 (decisão do Otávio, 06/12/2026, #135; prompts/29-quiz-versao-b.md), não há mais aviso de cookies.** O consentimento é dado no clique em "Fazer a Análise". Logo abaixo de cada botão que leva ao quiz, em letra pequena, vai a frase do bloco `consentimento`, abaixo, com "Política de Privacidade" como link para a política, numa aba nova. O clique conta como "aceitou": a página guarda a escolha como guardava com o "Aceitar" e só então carrega o Google Tag Manager, que carrega o Google Analytics e o Pixel da Meta, do mesmo jeito que o "Aceitar" carregava. Antes do clique, nada do Google nem da Meta. **Não há opção de recusa: quem não concorda não clica.** O jurídico deu o ok para esta forma de consentimento (Otávio, 06/12/2026); ele fica registrado na #135, no lugar do ok da #122, que era do aviso com "Aceitar" e "Recusar".

**Onde a frase aparece.** No protótipo do funil-01: em /analise/ (o quiz, versão b, `quiz-01-pagina` v20), embaixo dos três "Fazer a Análise" da abertura (o do cabeçalho, o da página e o botão fixo do rodapé no celular); em / (`landing-page-02` v9), embaixo de cada botão que leva ao quiz ("Fazer a Análise" e "Faça uma Análise..."). A página da política fica sem medição nenhuma. Diferente do aviso, a frase mora nas páginas (entregas), porque o lugar dela depende do desenho de cada botão; a montagem do site e os testes conferem que o texto de cada página é o deste bloco. O que muda no aceite (guardar a escolha e carregar o Tag Manager) continua no bloco da medição que a montagem acrescenta (entregas/prototipo-funil-01/medicao.mjs): ele pega o clique em qualquer elemento marcado com `data-aceite`, a marca que as páginas põem nesses botões.

**Regras que continuam** (#116 e #122): nada do Google nem da Meta antes do aceite (o Pixel entra só pelo Google Tag Manager); o consentimento de anúncio do Google fica sempre negado; o código da visita (id_sessao) não vai ao Google nem à Meta; o navegador guarda só a escolha.

**Status.** Decidido: a frase é a do Otávio, com o ok do jurídico (#135). Desatualizado porque a política, de que depende, está marcada (nucleo/regras/versionamento.md v3, 11.1). A política ainda descreve o aviso com "Aceitar" e "Recusar": os trechos e o texto novo proposto estão em prompts/29-quiz-versao-b-resposta.md, para o Otávio aprovar antes da publicação.

**Como ler o bloco.** Uma chave por linha, no formato `chave: valor`, com o valor numa linha só e sem aspas. A única chave é `frase`. Um link vai no formato `[texto](/caminho/)`, só para um endereço do próprio site, começando por "/"; na página, ele abre numa aba nova. Mudar a frase é mudar aqui, subir a versão, mudar a frase nas duas páginas e montar o site de novo: a montagem e os testes recusam a página com a frase diferente.

## Texto do aceite

```consentimento
frase: Ao clicar, você aceita a nossa [Política de Privacidade](/politica-de-privacidade/).
```

## O que mudou na versão 5

Decisão do Otávio, 06/12/2026 (base/decisoes.md, #135; prompts/29-quiz-versao-b.md), com o ok do jurídico. O aviso de cookies sai das três páginas, e o consentimento passa a ser dado no clique em "Fazer a Análise", com a frase do bloco `consentimento` embaixo de cada botão que leva ao quiz. O bloco `aviso` saiu; o texto dele, até a v4, era:

- titulo: Cookies e medição
- texto: A gente quer medir como este site é usado, com o Google Analytics, e medir os nossos anúncios no Facebook e no Instagram, com o Pixel da Meta. Os dois usam cookies e só entram se você aceitar. Se você recusar, nada muda na página. Dá para mudar a escolha depois, no link Cookies, no fim da página.
- aceitar: Aceitar
- recusar: Recusar
- politica: Como a gente cuida dos seus dados: [política de privacidade](/politica-de-privacidade/).
- reabrir: Cookies

O aprovado_por do Otávio fica com a data de 06/12/2026, porque a frase é a dele. depende_de: politica-de-privacidade 7 e decisoes 22.

## O que mudou na versão 4

Decisão do Otávio, 18/11/2026 (base/decisoes.md, #122, revisão da #116; pacote v7, aprovado pelo Otávio e pelo jurídico). Só a chave `texto` do bloco: o aviso passa a pedir a escolha também para o Pixel da Meta. As outras chaves não mudaram. O aviso sai do rascunho: decidido, com o Otávio em aprovado_por. depende_de: politica-de-privacidade 7 e decisoes 12.

## O que mudou na versão 3

Decisão do Otávio, 13/11/2026 (base/decisoes.md, #120; pedido 21, parte 21.2). Só a frase "Onde aparece": o quiz passa de /quiz/ a /analise/ no site do protótipo, e a página da política, onde o aviso também aparece desde a v11 do protótipo, entra na lista. O texto do aviso não mudou.

## O que mudou na versão 2

Respostas do Otávio aos "a definir" do funil, 13/11/2026 (base/decisoes.md, #117): a política de privacidade saiu do rascunho e ganhou página no protótipo. A linha `politica` passa a ter o link para ela, no lugar de "{{a definir: link da politica de privacidade}}", e "política" ganha o acento que faltava. O resto do texto não mudou. depende_de: politica-de-privacidade 4 e decisoes 7.

## Fontes

- base/decisoes.md (`decisoes` v22), #135: o aviso sai, o aceite no clique em "Fazer a Análise", a frase e o ok do jurídico; prompts/29-quiz-versao-b.md.
- base/decisoes.md (`decisoes` v12), #122: o "Aceitar" cobre o Google Analytics e o Pixel da Meta; o texto do bloco, do pacote v7.
- entregas/documentos/politica-de-privacidade.md (`politica-de-privacidade` v7), item 7: as duas medições, os cookies de cada uma e como mudar a escolha.

- base/decisoes.md (`decisoes` v6), #116: o aviso com "Aceitar" e "Recusar" do mesmo peso, o Google Analytics só depois do "Aceitar", o texto como rascunho até o Otávio aprovar.
- entregas/documentos/politica-de-privacidade.md (`politica-de-privacidade` v3), item 7: Google Analytics com cookies, só depois do "Aceitar"; recusar não muda nada na página; o link "Cookies" no fim da página para mudar a escolha.
- prompts/17-medicao-google.md (pedido 17), partes 17.1 e 17.2: onde o aviso aparece, o que ele não pode cobrir e o link para reabrir.
