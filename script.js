const apiKey = "AQUI_TU_API_KEY"; // ← pega tu API key aquí
const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("search");
const videosContainer = document.getElementById("videosContainer");

// Buscar videos
async function searchVideos(query) {
  videosContainer.innerHTML = "<p class='loading'>Buscando videos...</p>";

  try {
    const response = await fetch(
      `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&maxResults=12&q=${encodeURIComponent(
        query
      )}&key=${apiKey}`
    );

    const data = await response.json();

    if (data.items && data.items.length > 0) {
      displayVideos(data.items);
    } else {
      videosContainer.innerHTML = "<p class='loading'>No se encontraron resultados.</p>";
    }
  } catch (error) {
    console.error(error);
    videosContainer.innerHTML = "<p class='loading'>Error al cargar los videos.</p>";
  }
}

// Mostrar los videos en pantalla
function displayVideos(videos) {
  videosContainer.innerHTML = "";
  videos.forEach((video) => {
    const videoId = video.id.videoId;
    const title = video.snippet.title;
    const channel = video.snippet.channelTitle;

    const videoElement = document.createElement("div");
    videoElement.classList.add("video");

    videoElement.innerHTML = `
      <iframe src="https://www.youtube.com/embed/${videoId}" allowfullscreen></iframe>
      <div class="video-info">
        <h3>${title}</h3>
        <p>${channel}</p>
      </div>
    `;

    videosContainer.appendChild(videoElement);
  });
}

// Evento al hacer clic en buscar
searchBtn.addEventListener("click", () => {
  const query = searchInput.value.trim();
  if (query) searchVideos(query);
});

// Buscar al presionar Enter
searchInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    const query = searchInput.value.trim();
    if (query) searchVideos(query);
  }
});
