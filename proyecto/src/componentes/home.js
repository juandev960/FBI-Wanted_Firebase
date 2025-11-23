export default async function mostrarHome() {
    const appContainer = document.getElementById("app");
    appContainer.innerHTML = "<h2>Cargando fugitivos del FBI...</h2>";

    try {
        //  Consumir API del FBI
        const response = await fetch("https://api.fbi.gov/@wanted?pageSize=20");
        const data = await response.json();
        const fugitivos = data.items;

        //  Limpiar contenedor
        appContainer.innerHTML = "";

        //  Recorrer fugitivos y crear tarjetas
        fugitivos.forEach(fugitivo => {
            const card = document.createElement("div");
            card.classList.add("app-card");

            card.innerHTML = `
                <img src="${fugitivo.images?.[0]?.thumb || ''}" alt="Imagen del fugitivo">
                <div class="app-info">
                    <h2>${fugitivo.title}</h2>
                    <p><strong>Descripción:</strong> ${fugitivo.description || "Sin descripción"}</p>
                    <p><strong>Recompensa:</strong> ${fugitivo.reward_text || "No disponible"}</p>
                    <p><a href="${fugitivo.url}" target="_blank">Ver información oficial</a></p>
                </div>
            `;

            appContainer.appendChild(card);
        });

    } catch (error) {
        console.error("Error al cargar los datos:", error);
        appContainer.innerHTML = "<p>Error al cargar la lista de fugitivos </p>";
    }
}
