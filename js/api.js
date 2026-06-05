
const API_URL = 'https://api.jikan.moe/v4/seasons/2011/fall?sfw';


async function cargarAnimes() {
    try {
        
        const respuesta = await fetch(API_URL);
        
        if (!respuesta.ok) {
            throw new Error(`Error en la petición: ${respuesta.status}`);
        }

        const resultado = await respuesta.json();
        const listaAnimes = resultado.data; 

    
        const tablaBody = document.getElementById('anime-list');
        const tabla = document.getElementById('anime-table');
        const loader = document.getElementById('loading');

        
        tablaBody.innerHTML = '';

        
        listaAnimes.forEach(anime => {
            const fila = document.createElement('tr');

            
            const tituloEn = anime.title_english ? anime.title_english : 'No English Title Available';
            const sinopsis = anime.synopsis ? anime.synopsis : 'No synopsis available.';
            const anio = anime.year ? anime.year : '2011';
            const episodios = anime.episodes ? anime.episodes : 'N/A';
            
            
            const imagenUrl = anime.images && anime.images.jpg ? anime.images.jpg.image_url : '';

            
            fila.innerHTML = `
                <td><strong>${tituloEn}</strong></td>
                <td>${sinopsis}</td>
                <td>${anio}</td>
                <td><img src="${imagenUrl}" alt="${tituloEn}"></td>
                <td>${episodios}</td>
            `;

            
            tablaBody.appendChild(fila);
        });

        
        loader.style.display = 'none';
        tabla.style.display = 'table';

    } catch (error) {
        console.error('Ocurrió un error al procesar la API:', error);
        const loader = document.getElementById('loading');
        loader.innerText = 'Error crítico al conectar con la API de Anime.';
        loader.style.color = '#e74c3c';
    }
}


cargarAnimes();