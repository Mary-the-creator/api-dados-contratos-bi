# API de contratos para Data Platform

Cinco datasets REST que entregam contratos, cancelamentos e tarefas prontos para BI.

**Área:** Integrações e APIs

![Protótipo](tela.png)

## Problema
Os dados ficavam presos em variáveis de catálogo, difíceis de consumir por ferramentas analíticas.

## Solução
- Datasets por requisição, por contrato (linhas do MRVS) e por tarefa
- Valor técnico e texto exibido lado a lado
- Colunas estáveis mesmo com campos vazios
- Filtro por data de atualização e paginação para carga incremental

## Como funciona
```mermaid
flowchart LR
  R[(RITMs e variáveis)] --> S[Script Include de datasets] --> A[Scripted REST] --> D[Data Platform / BI]
```

## Tecnologias
Script Include · Scripted REST API · GlideRecord · JSON

## Neste repositório
- `prototipo.html`: protótipo navegável no navegador (baixe e abra)
- `dataset-variaveis.js`: trecho resumido da técnica

> Projeto desenvolvido na Agro Amazônia. Telas recriadas para portfólio no padrão visual do ConectAA, com dados fictícios; trechos de código, quando há, foram reescritos e resumidos e não são o código de produção.
