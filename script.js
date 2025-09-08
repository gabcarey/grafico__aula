let valores= [];

const addValor = (x) => {
  valores.push([valores.length+1,x]) // vetor + numero [1,10] [2,15] posiçao + numero
}
const media = () => {
  let soma = 0;
  for(x of valores)
    soma+= x[1]; // para somar as posiçoes 1, no caso 10, 15 
  return soma / valores.length; // média de vetor
}
//google charts:
const drawBasic =() => {
  var data = new google.visualization.DataTable(); //tabela de dados
  data.addColumn('number', 'Pos');
  data.addColumn('number', 'x');
  data.addRows(valores);
  var options = {hAxis: {title: 'Posicao'}, vAxis: {title: 'Valor de X'}};

  var chart = new google.visualization.LineChart(document.getElementById('chart_div'));
  chart.draw(data, options); // desenhe esse chart
}

//obs esses comandos de googlecharts tem no manual (não tem como saber mesmo)
const executar = () => {
  const x = Number(document.getElementById("v1").value);
  addValor(x);
  google.charts.load('current', {packages: ['corechart', 'line']});
  google.charts.setOnLoadCallback(drawBasic);
  document.getElementById("media").innerHTML = `Media: ${media()}`;
}