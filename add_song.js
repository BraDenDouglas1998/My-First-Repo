document.addEventListener('DOMContentLoaded', () => {
    document.querySelector('#add-button').addEventListener('click', addSong);
});

async function addSong() {
    const genreInput = document.querySelector('#genre').value;

    const song = {
        title: document.querySelector('#title').value,
        artist: document.querySelector('#artist').value,
        releaseDate: document.querySelector('#release').value,
        popularity: Number(document.querySelector('#popularity').value),
        genre: genreInput ? genreInput.split(',').map(item => item.trim()) : []
    };

    try {
        const response = await fetch('http://localhost:5000/api/songs', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(song)
        });

        if (response.ok) {
            const result = await response.json();

            alert('Added song with ID: ' + result._id);

            document.querySelector('form').reset();
            document.querySelector('#error').textContent = '';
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