const energiaRecibilida="8500";
const recargarEnergia2:number=1500;
const recargarEnergia:number=1500;
// Convertir string a number usando parseInt
const energiaTotal:number=parseInt(energiaRecibilida)+recargarEnergia;
console.log(`Energía total ${energiaTotal}`);

// otra forma de convertir string a number usando el operador +
const energiaTotal2:number= +energiaRecibilida+recargarEnergia;
console.log(`Energía total ${energiaTotal2}`);

// Convertir number a string usando toString
const energiaTotalString:string=energiaTotal.toString();
console.log(`Energía total en string ${energiaTotalString}`);

// otra forma de convertir number a string usando el operador +
const energiaTotalString2:string=energiaTotal+"";
console.log(`Energía total en string ${energiaTotalString2}`);

const energiaTotal3 = "32.2";
// Convertir string a number usando parseFloat

const energiaTotal4:number=parseFloat(energiaTotal3)+recargarEnergia;
console.log(`Energía total ${energiaTotal3}`);

