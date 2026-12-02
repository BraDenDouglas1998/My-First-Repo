document.addEventListener('DOMContentLoaded', async () => {
    const urlParams = new URLSearchParams(window.location.search);

    const songId = urlParams.get('id');

    document.querySelector('#update-button').addEventListener('click', updateSong);

    try {
        const response = await fetch(`http://localhost:5000/api/songs/${songId}`);

        if (!response.ok) {
            throw new Error('Unable to find song');
        }

        const song = await response.json();

        document.querySelector('#song-id').value = song._id;
        document.querySelector('#title').value = song.title;
        document.querySelector('#artist').value = song.artist;
        document.querySelector('#release').value = song.releaseDate.substring(0, 10);
        document.querySelector('#popularity').value = song.popularity;
        document.querySelector('#genre').value = song.genre.join(', ');
    }
    catch (error) {
        document.querySelector('#error').textContent = error.message;
    }
});

async function updateSong() {
    const songId = document.querySelector('#song-id').value;

    const genreInput = document.querySelector('#genre').value;

    const song = {
        title: document.querySelector('#title').value,
        artist: document.querySelector('#artist').value,
        releaseDate: document.querySelector('#release').value,
        popularity: Number(document.querySelector('#popularity').value),
        genre: genreInput ? genreInput.split(',').map(item => item.trim()) : []
    };

    try {
        const response = await fetch(`http://localhost:5000/api/songs/${songId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(song)
        });

        if (response.ok) {
            alert('Song successfully updated!');
            window.location.href = 'index.html';
        }
        else {
            const error = await response.json();
            document.querySelector('#error').textContent = error.error;
        }
    }
    catch (error) {
        document.querySelector('#error').textContent = error.message;
    }
}