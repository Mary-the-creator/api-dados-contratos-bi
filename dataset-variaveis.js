// Todas as variáveis do item viram colunas, mesmo vazias
_linha: function (ritm, perguntas, respostas) {
  var linha = { numero: ritm.getValue('number'), estado: ritm.state.getDisplayValue() };
  perguntas.forEach(function (p) {
    var valor = respostas[p.id] || '';
    linha[p.nome] = valor;
    linha['dv_' + p.nome] = valor ? ritm.variables[p.nome].getDisplayValue() : '';
  });
  return linha;
}
