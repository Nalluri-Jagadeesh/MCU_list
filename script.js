
const movies = [
    // PHASE 1
    { title: "Iron Man", year: 2008, phase: 1, image: "1.jpeg" },
    { title: "The Incredible Hulk", year: 2008, phase: 1, image: "2.jpeg" },
    { title: "Iron Man 2", year: 2010, phase: 1, image: "3.jpeg" },
    { title: "Thor", year: 2011, phase: 1, image: "4.jpeg" },
    { title: "Captain America: The First Avenger", year: 2011, phase: 1, image: "6.jpeg" },
    { title: "The Avengers", year: 2012, phase: 1, image: "5.jpeg" },

    // PHASE 2
    { title: "Iron Man 3", year: 2013, phase: 2, image: "7.jpeg" },
    { title: "Thor: The Dark World", year: 2013, phase: 2, image: "8.jpeg" },
    { title: "Captain America: The Winter Soldier", year: 2014, phase: 2, image: "9.jpeg" },
    { title: "Guardians of the Galaxy", year: 2014, phase: 2, image: "10.jpeg" },
    { title: "Avengers: Age of Ultron", year: 2015, phase: 2, image: "11.jpeg" },
    { title: "Ant-Man", year: 2015, phase: 2, image: "12.jpeg" },

    // PHASE 3
    { title: "Captain America: Civil War", year: 2016, phase: 3, image: "13.jpeg" },
    { title: "Doctor Strange", year: 2016, phase: 3, image: "14.jpeg" },
    { title: "Guardians of the Galaxy Vol. 2", year: 2017, phase: 3, image: "15.jpeg" },
    { title: "Spider-Man: Homecoming", year: 2017, phase: 3, image: "16.jpeg" },
    { title: "Thor: Ragnarok", year: 2017, phase: 3, image: "17.jpeg" },
    { title: "Black Panther", year: 2018, phase: 3, image: "18.jpeg" },
    { title: "Avengers: Infinity War", year: 2018, phase: 3, image: "19.jpeg" },
    { title: "Ant-Man and the Wasp", year: 2018, phase: 3, image: "20.jpeg" },
    { title: "Captain Marvel", year: 2019, phase: 3, image: "21.jpeg" },
    { title: "Avengers: Endgame", year: 2019, phase: 3, image: "22.jpeg" },
    { title: "Spider-Man: Far From Home", year: 2019, phase: 3, image: "23.jpeg" },

    // PHASE 4
    { title: "Black Widow", year: 2021, phase: 4, image: "24.jpeg" },
    { title: "Shang-Chi and the Legend of the Ten Rings", year: 2021, phase: 4, image: "25.jpeg" },
    { title: "Eternals", year: 2021, phase: 4, image: "26.jpeg" },
    { title: "Spider-Man: No Way Home", year: 2021, phase: 4, image: "27.jpeg" },
    { title: "Doctor Strange in the Multiverse of Madness", year: 2022, phase: 4, image: "28.jpeg" },
    { title: "Thor: Love and Thunder", year: 2022, phase: 4, image: "29.jpeg" },
    { title: "Black Panther: Wakanda Forever", year: 2022, phase: 4, image: "30.jpeg" },

    // PHASE 5
    { title: "Ant-Man and the Wasp: Quantumania", year: 2023, phase: 5, image: "31.jpeg" },
    { title: "Guardians of the Galaxy Vol. 3", year: 2023, phase: 5, image: "32.jpeg" },
    { title: "The Marvels", year: 2023, phase: 5, image: "33.jpeg" },
    { title: "Deadpool & Wolverine", year: 2024, phase: 5, image: "34.jpeg" },
    { title: "Captain America: Brave New World", year: 2025, phase: 5, image: "35.jpeg" },
    { title: "Thunderbolts*", year: 2025, phase: 5, image: "36.jpeg" },

    // PHASE 6
    { title: "The Fantastic Four: First Steps", year: 2025, phase: 6, image: "37.jpeg" },
    { title: "Spider-Man: Brand New Day", year: 2026, phase: 6, image: "38.jpeg" }
];

const phaseDetails = {
    1: "Infinity Saga (2008–2012)",
    2: "Infinity Saga (2013–2015)",
    3: "Infinity Saga (2016–2019)",
    4: "Multiverse Saga (2021–2022)",
    5: "Multiverse Saga (2023–2025)",
    6: "Multiverse Saga (2025–2026)"
};

const STORAGE_KEY = "mcu-watched-movies";

let watchedMovies = JSON.parse(
    localStorage.getItem(STORAGE_KEY) || "[]"
);

const movieContainer = document.getElementById("movieContainer");
const searchInput = document.getElementById("searchInput");
const filterSelect = document.getElementById("filterSelect");

function saveProgress() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(watchedMovies));
}

function updateProgress() {
    const total = movies.length;
    const watched = watchedMovies.length;
    const remaining = total - watched;
    const percentage = Math.round((watched / total) * 100);

    document.getElementById("watchedCount").textContent = watched;
    document.getElementById("progressPercent").textContent =
        percentage + "% completed";
    document.getElementById("remainingCount").textContent =
        remaining + " movies remaining";
    document.getElementById("progressBar").style.width =
        percentage + "%";
}

function renderMovies() {
    const searchText = searchInput.value.toLowerCase().trim();
    const filter = filterSelect.value;

    movieContainer.innerHTML = "";

    for (let phase = 1; phase <= 6; phase++) {
        const phaseMovies = movies.filter(movie => {
            const matchesPhase = movie.phase === phase;
            const matchesSearch = movie.title.toLowerCase().includes(searchText);
            const isWatched = watchedMovies.includes(movie.title);

            const matchesFilter =
                filter === "all" ||
                (filter === "watched" && isWatched) ||
                (filter === "unwatched" && !isWatched);

            return matchesPhase && matchesSearch && matchesFilter;
        });

        if (phaseMovies.length === 0) continue;

        const section = document.createElement("section");
        section.className = "phase-section";

        section.innerHTML = `
            <h2 class="phase-title">
                Phase ${phase}
                <span class="phase-subtitle">${phaseDetails[phase]}</span>
            </h2>

            <div class="movie-grid">
                ${phaseMovies.map(movie => {
                    const isWatched = watchedMovies.includes(movie.title);

                    return `
                        <article class="movie-card ${isWatched ? "watched" : ""}">
                            <div class="poster">
                                <div class="poster-fallback">
                                    ${movie.title}
                                </div>
                                <img
                                    src="images/${movie.image}"
                                    alt="${movie.title} poster"
                                    onerror="this.style.display='none'"
                                >
                            </div>

                            <div class="movie-info">
                                <h3>${movie.title}</h3>
                                <p>${movie.year}</p>

                                <label class="watch-label">
                                    <input
                                        type="checkbox"
                                        data-title="${movie.title}"
                                        ${isWatched ? "checked" : ""}
                                    >
                                    Watched
                                </label>
                            </div>
                        </article>
                    `;
                }).join("")}
            </div>
        `;

        movieContainer.appendChild(section);
    }

    if (!movieContainer.innerHTML) {
        movieContainer.innerHTML =
            '<p class="empty-message">No movies found.</p>';
    }

    updateProgress();
}

movieContainer.addEventListener("change", function(event) {
    if (!event.target.matches('input[type="checkbox"]')) return;

    const title = event.target.dataset.title;

    if (event.target.checked) {
        if (!watchedMovies.includes(title)) {
            watchedMovies.push(title);
        }
    } else {
        watchedMovies = watchedMovies.filter(movie => movie !== title);
    }

    saveProgress();
    renderMovies();
});

searchInput.addEventListener("input", renderMovies);
filterSelect.addEventListener("change", renderMovies);

document.getElementById("resetButton").addEventListener("click", function() {
    if (!confirm("Are you sure you want to reset all watched movies?")) return;

    watchedMovies = [];
    saveProgress();
    renderMovies();
});

renderMovies();
