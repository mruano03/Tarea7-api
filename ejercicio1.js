fetch("https://api.funtranslations.com/translate/yoda.json", {
    method: "POST",
    headers: {
        "Content-Type": "application/x-www-form-urlencoded"
    },
    body: "text=Hello Obi Wan"
})
    .then(response => response.json())
    .then(data => {
        if (data.contents && data.contents.translated) {
            console.log(data.contents.translated);
        } else {
            console.log("Error en la respuesta de la API:", data);
        }
        console.log("texto traducido:", data.contents.text);
    })
    .catch(error => console.error(error));

