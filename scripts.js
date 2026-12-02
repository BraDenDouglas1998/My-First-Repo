document.addEventListener('DOMContentLoaded', getSongs);

async function getSongs() {
    try {
        const response = await fetch('http://localhost:5000/api/songs');

        const songs = await response.json();

        const songList = document.querySelector('#list-of-songs');

        songList.innerHTML = '';

        songs.forEach(song => {
            const songElement = document.createElement('div');

            const title = document.createElement('h2');
            title.textContent = song.title;

            const artist = document.createElement('p');
            artist.textContent = 'Artist: ' + song.artist;

            const detailsLink = document.createElement('a');
            detailsLink.href = `details.html?id=${song._id}`;
            detailsLink.textContent = 'Details';

            const editLink = document.createElement('a');
            editLink.href = `edit.html?id=${song._id}`;
            editLink.textContent = ' Edit Song';

            songElement.appendChild(title);
            songElement.appendChild(artist);
            songElement.appendChild(detailsLink);
            songElement.appendChild(editLink);

            songList.appendChild(songElement);
        });
    }
    catch (error) {
        console.error('Unable to retrieve songs:', error);
    }
}