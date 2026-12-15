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


            const lienFilm = document.getElementById("lien-" + numeroCadre);
            if (lienFilm) {
                lienFilm.href = "Movie.html?i=" + idFilm;
            }

        } catch (e) {
            console.error("Error", e)
        }
    }
}
request()


const champRecherche = document.getElementById("rechercher");
const btnRecherche = document.getElementById("boutton-recherche");
const resultats = document.getElementById("resultats-recherche")


if (btnRecherche) {
    async function lancerRecherche() {
        const recherche = champRecherche.value;



        const urlRecherche = "https://omdbapi.com/?s=" + encodeURIComponent(recherche) + "&type=movie&apikey=e75e5898";

        try {
            const answer = await fetch(urlRecherche);
            const data = await answer.json();


            resultats.replaceChildren();

            if (data.Response === "True") {
                data.Search.forEach(film => {

                    const article = document.createElement("article");
                    article.classList.add("produit");

                    const affiche = film.Poster;



                    const img = document.createElement("img");
                    img.src = affiche;
                    img.alt = "Affiche";

                    const titre = document.createElement("h2");
                    titre.textContent = film.Title;

                    const date = document.createElement("p");
                    date.textContent = film.Year;

                    const lien = document.createElement("a");

                    lien.href = "Movie.html?i=" + film.imdbID;
                    lien.textContent = "Découvrir";


                    article.appendChild(img);
                    article.appendChild(titre);
                    article.appendChild(date);
                    article.appendChild(lien);



                    resultats.appendChild(article);
                });
            }
        } catch (e) {
            console.error("Erreur :", e);
        }
    }

        btnRecherche.addEventListener("click", lancerRecherche);

}

if (document.getElementById("details-film")) {

    const idFilm = window.location.search.slice(3);

    async function chargerDetailsFilm() {


        const urlDetails = "https://omdbapi.com/?i=" + idFilm + "&plot=full&apikey=e75e5898";

        try {
            const answer = await fetch(urlDetails);
            const data = await answer.json();

            if (data.Response === "True") {
                document.getElementById("titre-film").textContent = data.Title;
                document.getElementById("affiche-film").src = data.Poster;
                document.getElementById("genre-film").textContent = "Genre : " + data.Genre;
                document.getElementById("resume-film").textContent = data.Plot;
                document.getElementById("acteur-film").textContent = "Acteurs : " + data.Actors;
            }
        } catch (e) {
            console.error("Erreur :", e);
        }
    }

    chargerDetailsFilm();
}