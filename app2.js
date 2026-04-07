document.addEventListener("DOMContentLoaded", function () {
    const characterContainer = document.getElementById('characterContainer');

    // Fetch API (Personajes de Rick and Morty)
    fetch('https://rickandmortyapi.com/api/character')
        .then(response => response.json())
        .then(data => {
            const characters = data.results;
            characters.forEach(character => {
                const characterCard = document.createElement('div');
                characterCard.classList.add('character-card');
                characterCard.innerHTML = `
                    <div class="character-image">
                        <img src="${character.image}" alt="${character.name}">
                    </div>
                    <h2 class="character-name">${character.name}</h2>
                    <p class="character-status">Estado: ${character.status}</p>
                    <p class="character-species">Especie: ${character.species}</p>
                `;
                characterContainer.appendChild(characterCard);
            });
        })
        .catch(error => {
            console.error('Error: No se pudo cargar la API', error);
            characterContainer.innerHTML = 'Error: No se encontraron los personajes.';
        });
});


document.addEventListener("DOMContentLoaded", function () {
    const cocktailContainer = document.getElementById('cocktailContainer');

    // Fetch API (Filtrar por categoría "Cocktail")
    fetch('https://www.thecocktaildb.com/api/json/v1/1/filter.php?c=Cocktail')
        .then(response => response.json())
        .then(data => {
            const drinks = data.drinks;

            // Mostrar solo algunas bebidas, por ejemplo, 20 recomendaciones
            const recommendedDrinks = drinks.slice(0, 30);

            const drinkDetailsPromises = recommendedDrinks.map(drink => {
                return fetch(`https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i=${drink.idDrink}`)
                    .then(response => response.json())
                    .then(data => data.drinks[0]);
            });

            // Esperar a que se obtengan todos los detalles de los cócteles
            Promise.all(drinkDetailsPromises)
                .then(drinkDetails => {
                    drinkDetails.forEach(drink => {
                        const cocktailCard = document.createElement('div');
                        cocktailCard.classList.add('cocktail-card');
                        cocktailCard.innerHTML = `
                            <div class="cocktail-image">
                                <img src="${drink.strDrinkThumb}" alt="${drink.strDrink}">
                            </div>
                            <h2 class="cocktail-name">${drink.strDrink}</h2>
                            <h3 class="h3Bebidas">Ingredientes:</h3>
                            <ul class="cocktail-ingredients">
                                ${Object.keys(drink)
                                .filter(key => key.startsWith('strIngredient') && drink[key])
                                .map(key => `<li>${drink[key]}</li>`)
                                .join('')}
                            </ul>
                            <h3 class="h3Bebidas">Instrucciones:</h3>
                            <p class="cocktail-instructions">${drink.strInstructions}</p>                            
                        `;
                        cocktailContainer.appendChild(cocktailCard);
                    });
                })
                .catch(error => {
                    console.error('Error: No se pudieron cargar los detalles de los cócteles', error);
                    cocktailContainer.innerHTML = 'Error: No se encontraron cócteles.';
                });
        })
        .catch(error => {
            console.error('Error: No se pudo cargar la API', error);
            cocktailContainer.innerHTML = 'Error: No se encontraron cócteles.';
        });
});


document.addEventListener("DOMContentLoaded", function () {
    const trailerContainer = document.getElementById('trailerContainer');
    const apiKey = 'b0e6d5bef2a691a1d83273fec4b04323'; // Reemplaza con tu clave de API de TMDb

    // Función para buscar trailers de películas
    function fetchTrailers() {
        fetch(`https://api.themoviedb.org/3/movie/popular?api_key=${apiKey}&language=en-US&page=1`)
            .then(response => response.json())
            .then(data => {
                const movies = data.results;

                movies.forEach(movie => {
                    const movieId = movie.id;

                    // Obtener los trailers de cada película
                    fetch(`https://api.themoviedb.org/3/movie/${movieId}/videos?api_key=${apiKey}`)
                        .then(response => response.json())
                        .then(videoData => {
                            const trailer = videoData.results.find(video => video.type === 'Trailer');

                            if (trailer) {
                                const trailerCard = document.createElement('div');
                                trailerCard.classList.add('trailer-card');
                                trailerCard.innerHTML = `
                                <div class="trailer-image">
                                    <img src="https://image.tmdb.org/t/p/w500/${movie.poster_path}" alt="${movie.title}">
                                </div>
                                <h2 class="trailer-title">${movie.title}</h2>
                                <p class="trailer-link"><a href="https://www.youtube.com/watch?v=${trailer.key}" target="_blank">Ver Trailer</a></p>
                            `;
                                trailerContainer.appendChild(trailerCard);
                            }
                        })
                        .catch(error => console.error('Error al obtener los trailers:', error));
                });
            })
            .catch(error => {
                console.error('Error al obtener las películas:', error);
                trailerContainer.innerHTML = 'Error: No se encontraron trailers.';
            });
    }

    fetchTrailers();
});
