
const claveapi = '6f4ab13de21a4390bfb184426251909';
const idioma = 'es';
const ciudad = 'Arequipa';

const apiClimaActual = 'http://api.weatherapi.com/v1/current.json?key=6f4ab13de21a4390bfb184426251909&q=arequipa&aqi=nos'

const response = await fetch(apiClimaActual);
let data = await response.json();

console.log(data.location.localtime);

