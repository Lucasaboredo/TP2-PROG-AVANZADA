//Calcular estadísticas de red
const traficoRed = {
"08:00": 1250, // MB transferidos
"09:00": 1870,
"10:00": 2100,
"11:00": 1950,
"12:00": 1600,
"13:00": 1300,
"14:00": 1700,
"15:00": 2200,
"16:00": 1800,
"17:00": 1500
};
// Calcula el total de datos transferidos
total=Object.values(traficoRed).reduce((acumulador,valor)=>acumulador+valor,0)
console.log("Total de datos transferidos:", total, "MB");
// Encuentra la hora con mayor tráfico
horamayor=Object.keys(traficoRed).reduce((a,b)=>traficoRed[a]>traficoRed[b]?a:b)
console.log("Hora con mayor tráfico:", horamayor);