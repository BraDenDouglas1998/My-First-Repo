document.addEventListener('DOMContentLoaded', getSongDetails);

async function getSongDetails() {
    const urlParams = new URLSearchParams(window.location.search);

    const songId = urlParams.get('id');

    try {
        const response = await fetch(`http://localhost:5000/api/songs/${songId}`);

        if (!response.ok) {
            throw new Error('Unable to find song');
        }

        const song = await response.json();

        document.querySelector('h1').textContent = song.title;

        const details = document.querySelector('#song-details');

        details.innerHTML = `
            <p>Title: ${song.title}</p>
            <p>Artist: ${song.artist}</p>
            <p>Popularity: ${song.popularity}</p>
            <p>Release Date: ${song.releaseDate}</p>
            <p>Genre: ${song.genre.join(', ')}</p>
        `;
    }
    catch (error) {
        document.querySelector('#song-details').textContent = error.message;
    }
}