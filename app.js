document.addEventListener("DOMContentLoaded", function () {
    const celebrityTableBody = document.querySelector('#celebrityTable tbody');
    const celebrities = [
        'Michael Jordan', 'Brad Pitt', 'Angelina Jolie', 'Leonardo DiCaprio', 'Beyoncé',
        'Larry the Cable Guy', 'Andy Rourke', 'Walter Afanasieff', 'Barbara Broccoli',
        'Jason Chang', 'Federico Castelluccio', 'Chazz Palminteri', 'Alfie Allen',
        'Jeremy Jordan', 'Jamie Dornan', 'Ioan Gruffudd', 'Dwayne Hickman',
        'Roland Gift', 'Claudette Ortiz', 'Christoph Sanders', 'Dave Grohl', 'Duane Eddy'
    ];

    const apiKey = 'lqwmXX/k/MI8rWaSMiun4A==pKJVssbQaP4wjoy9'; // Tu API key aquí

    const fetchCelebrity = (name) => {
        const url = `https://api.api-ninjas.com/v1/celebrity?name=${encodeURIComponent(name)}`;
        return fetch(url, {
            method: 'GET',
            headers: { 'X-Api-Key': apiKey }
        })
            .then(response => {
                if (!response.ok) {
                    throw new Error(`Error ${response.status}: ${response.statusText}`);
                }
                return response.json();
            });
    };

    Promise.all(celebrities.map(fetchCelebrity))
        .then(dataArray => {
            dataArray.forEach(data => {
                if (data.length > 0) {
                    const celeb = data[0];
                    const row = document.createElement('tr');
                    row.innerHTML = `
                        <td>${celeb.name}</td>
                        <td>${celeb.age ? celeb.age : 'Desconocida'}</td>
                        <td>${celeb.birthday ? celeb.birthday : 'Desconocida'}</td>
                        <td>${celeb.gender ? celeb.gender : 'Desconocido'}</td>
                        <td>${celeb.occupation.join(', ')}</td>
                        <td>${celeb.nationality ? celeb.nationality : 'Desconocida'}</td>
                        <td>${celeb.height ? celeb.height + ' m' : 'Desconocida'}</td>
                        <td>$${celeb.net_worth ? celeb.net_worth : 'Desconocido'}</td>
                    `;
                    celebrityTableBody.appendChild(row);
                } else {
                    throw new Error('Datos de la celebridad no disponibles');
                }
            });
        })
        .catch(error => {
            console.error('Error: No se cargó la API correctamente', error);
            celebrityTableBody.innerHTML = '<tr><td colspan="8">Error al cargar los datos de las celebridades.</td></tr>';
        });
});


// Definimos la variable pagina que será modificada por el input
let pagina = 1;

// Función para cargar las películas de la API con la página seleccionada
const cargarPeliculas = async () => {
    try {
        const respuesta = await fetch(`https://api.themoviedb.org/3/movie/popular?api_key=b0e6d5bef2a691a1d83273fec4b04323&language=es-MX&page=${pagina}`);

        console.log(respuesta);

        // Si la respuesta es correcta
        if (respuesta.status === 200) {
            const datos = await respuesta.json();

            let peliculas = '';
            datos.results.forEach(pelicula => {
                peliculas += `
					<div class="pelicula">
						<img class="poster" src="https://image.tmdb.org/t/p/w500/${pelicula.poster_path}">
						<h3 class="titulo">${pelicula.title}</h3>
                        <p class="descripcion">${pelicula.overview}</p>
                        <p class="fecha">Fecha de estreno: ${pelicula.release_date}</p>
                        <p class="calificacion">Calificación: ${pelicula.vote_average}</p>
                    </div>
					</div>
				`;
            });

            document.getElementById('contenedor').innerHTML = peliculas;

        } else if (respuesta.status === 401) {
            console.log('Pusiste la llave mal');
        } else if (respuesta.status === 404) {
            console.log('La película que buscas no existe');
        } else {
            console.log('Hubo un error y no sabemos qué pasó');
        }

    } catch (error) {
        console.log(error);
    }
}

// Función para actualizar la página según el input y recargar las películas
document.getElementById('cargarPagina').addEventListener('click', () => {
    const nuevaPagina = document.getElementById('pagina').value;
    if (nuevaPagina > 0) {
        pagina = nuevaPagina; // Actualizamos el valor de la página
        cargarPeliculas(); // Cargamos las películas con la nueva página
    }
});

// Cargamos las películas iniciales (página 1 por defecto)
cargarPeliculas();

