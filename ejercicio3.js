// Ejercicio 3: Manejador de Errores Pokémon
// Objetivo: Aprender a manejar respuestas de error de una API

// Función para buscar un Pokémon usando la PokéAPI
function buscarPokemon(nombre) {
    console.log(`Buscando Pokémon: ${nombre}`);
    console.log("=".repeat(50));

    // URL de la PokéAPI
    const url = `https://pokeapi.co/api/v2/pokemon/${nombre.toLowerCase()}`;

    fetch(url)
        .then(response => {
            // Verificar si la respuesta es exitosa
            if (!response.ok) {
                // Si no es exitosa, lanzar un error con el código de estado
                throw new Error(`HTTP ${response.status}: ${response.statusText}`);
            }
            // Si es exitosa, convertir a JSON
            return response.json();
        })
        .then(data => {
            // Si llega aquí, el Pokémon existe
            console.log(`✅ ¡Pokémon encontrado!`);
            console.log(`Nombre: ${data.name.charAt(0).toUpperCase() + data.name.slice(1)}`);
            console.log(`ID: ${data.id}`);
            console.log(`Altura: ${data.height / 10} m`);
            console.log(`Peso: ${data.weight / 10} kg`);
            console.log(`Tipo(s): ${data.types.map(type => type.type.name).join(', ')}`);
        })
        .catch(error => {
            // Manejar errores tanto de red como de API
            console.log(`❌ Error: No se encontró el Pokémon '${nombre}'`);
            console.log(`Detalles del error: ${error.message}`);
            console.log("Sugerencias:");
            console.log("- Verifica que el nombre esté escrito correctamente");
            console.log("- Algunos Pokémon populares: pikachu, charizard, bulbasaur, squirtle");
        });
}

// Probar con un Pokémon que existe
console.log("=== PRUEBA CON POKÉMON EXISTENTE ===");
buscarPokemon("pikachu");

console.log("\n" + "=".repeat(50) + "\n");

// Probar con un Pokémon que NO existe (como pide el ejercicio)
console.log("=== PRUEBA CON POKÉMON INEXISTENTE ===");
buscarPokemon("pikachuuuu");
