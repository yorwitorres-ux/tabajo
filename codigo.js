const claveapi = '6f4ab13de21a4390bfb184426251909';
const idioma = 'es';
const ciudad = 'Arequipa';

async function obtenerClima() {

    const cuidad = inpCiudad.value;
    if (!cuidad) {
        alert('por favor,ingresa una ciudad');
        return;

    }

    const apiclimaActual = 'http://api.weatherapi.com/v1/current.json?key=6f4ab13de21a4390bfb184426251909&q=london&aqi=yes'


    const response = await fetch(apiclimaActual);
    const data = await response.json();

    mostrarClima(data);

}
function mostrarClima(data) {
    document.querySelector('.clima-icono').src = data.current.condition.icon;
    document.querySelector('.clima-icono').innerHTML = data.current.condition.icon;
    document.querySelector('.temp').innerHTML = data.current.condition.icon;
    document.querySelector('.ciudad').innerHTML = data.current.condition.icon;
    document.querySelector('.humedad').innerHTML = data.current.condition.icon;
    document.querySelector('.viento').innerHTML = data.current.condition.icon;
}