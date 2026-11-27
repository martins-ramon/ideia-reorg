# Reorganização de IDeIA

Abra **ideia-reorganizacao.html** no navegador para apresentar a reorganização da área IDEIA da TOTVS. O arquivo é autocontido e funciona offline.

## Consultar e apresentar

- A página abre em **Visão atual**, com as responsabilidades antes da reorganização. As linhas agrupam as disciplinas, e as colunas mostram as tribes OES, GEDIA, ID (Inteligência de Dados) e IA (Inteligência Artificial). A célula **Responsável** indica a tribe que responde pela disciplina.
- Selecione **Nova visão** para apresentar as responsabilidades após a reorganização. Selecione **Antes / Depois** para ver os dois momentos lado a lado e deslize a matriz na horizontal em telas estreitas. A seção **Movimentação de pessoas** aparece nesses dois modos.
- Use **Quadro original** para consultar a foto que serviu de referência ao material.
- Use **Imprimir / PDF** para gerar uma página A4 em paisagem com as duas visões lado a lado e a movimentação de pessoas.

## Editar e gerar

Os arquivos fonte são `index.html` (estrutura), `styles.css` (aparência), `content.js` (responsabilidades e transferências) e `app.js` (renderização e interações). Depois de editar, gere novamente o HTML com Node.js.

```sh
node scripts/build.mjs
```

O comando valida a sintaxe do JavaScript e incorpora os estilos, os scripts e a foto do quadro em `ideia-reorganizacao.html`.
