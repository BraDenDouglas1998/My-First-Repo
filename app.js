const express = require('express');
const cors = require('cors');

const app = express();
const router = express.Router();

app.use(cors());

const songs = [
   {
      title: "Uptown Funk",
      artist: "Bruno Mars",
      rating: 10,
      genre: ["Funk", "Boogie"]
   },
   {
      title: "Blinding Lights",
      artist: "The Weeknd",
      rating: 9,
      genre: ["Pop", "Synthwave"]
   }
];

router.get('/songs', (req, res) => {
   res.json(songs);
});

app.use('/api', router);

app.listen(3000, () => {
   console.log("Listening on port 3000");
});