// Obtén tu API key de https://openweathermap.org/api
const API_KEY = "c824be2731dbe3db4e655fd4beb64ba3";
fetch("https://api.openweathermap.org/data/2.5/weather?lat=14.297017&lon=-89.656676&appid=" + API_KEY + "&units=metric", {
    method: "GET",
    headers: {      // 'application/json' es el tipo de contenido que se envía  
        "Content-Type": "application/json"  
    }
})
    .then(response => response.json())
    .then(data => {
        console.log(data);
        console.log("temperatura:", data.main.temp);
        console.log("humedad:", data.main.humidity);
        console.log("presion:", data.main.pressure);
        console.log("velocidad del viento:", data.wind.speed);
        console.log("direccion del viento:", data.wind.deg);
        console.log("nubosidad:", data.clouds.all);
    })
    .catch(error => console.error(error));