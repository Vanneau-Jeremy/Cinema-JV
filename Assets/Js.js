const listeFilms = [
    "tt3896198", // Guardians of the Galaxy Vol. 2
    "tt1375666", // Inception
    "tt0133093", // The Matrix
    "tt0816692", // Interstellar
    "tt0110912", // Pulp Fiction
    "tt0468569", // The Dark Knight
    "tt0120737", // Le Seigneur des Anneaux : La Communauté de l'Anneau
    "tt4154796"  // Avengers: Endgame
];


async function request() {

    for (let i = 0; i < listeFilms.length; i++) {
        const idFilm = listeFilms[i]
        const url = "https://omdbapi.com/?i=" + idFilm + "&apikey=e75e5898";

        try {
            const answer = await fetch(url)
            const data = await answer.json()

            const numeroCadre = i + 1;

            document.getElementById("titre-" + numeroCadre).textContent = data.Title;
            document.getElementById("date-" + numeroCadre).textContent = data.Year;
            document.getElementById("poster-" + numeroCadre).src = data.Poster;

        } catch (e) {
            console.error("Error", e)
        }
    }
}

request()