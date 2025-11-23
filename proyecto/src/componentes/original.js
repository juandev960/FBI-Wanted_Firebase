import { db } from '../firebaseConfig.js';
import { collection, addDoc } from 'firebase/firestore';

export default async function mostrarOriginal() {

    // llamar a la API del FBI (trae los primeros 12 fugitivos)
    const respuesta = await fetch("https://api.fbi.gov/@wanted?pageSize=12");
    const datos = await respuesta.json();

    const fugitivos = datos.items;

    // Contenedor principal
    const app = document.getElementById("app");
    app.innerHTML = "";

    const listaDiv = document.createElement("div");
    listaDiv.style.display = "grid";
    listaDiv.style.gridTemplateColumns = "repeat(auto-fill, minmax(180px, 1fr))";
    listaDiv.style.gap = "15px";

    const detalleDiv = document.createElement("div");
    detalleDiv.style.marginTop = "20px";

    // mostrar tarjetas con imagen y nombre
    fugitivos.forEach(f => {
        const card = document.createElement("div");
        card.style.border = "1px solid #ccc";
        card.style.borderRadius = "10px";
        card.style.padding = "10px";
        card.style.textAlign = "center";
        card.style.cursor = "pointer";
        card.style.background = "#fafafa";

        const img = document.createElement("img");
        img.src = f.images?.[0]?.thumb || "";
        img.style.width = "100%";
        img.style.height = "150px";
        img.style.objectFit = "cover";
        img.style.borderRadius = "8px";

        const title = document.createElement("p");
        title.textContent = f.title;
        title.style.fontWeight = "bold";

        card.appendChild(img);
        card.appendChild(title);

        // Al hacer clic, muestra el panel editable
        card.onclick = () => mostrarDetalle(f, detalleDiv);

        listaDiv.appendChild(card);
    });

    app.appendChild(listaDiv);
    app.appendChild(detalleDiv);
}

// Función para mostrar detalle editable del fugitivo
function mostrarDetalle(fugitivo, detalleDiv) {
    detalleDiv.innerHTML = "";

    let objetoEditable = {
        titulo: fugitivo.title || "",
        descripcion: fugitivo.description || "",
        imagen: fugitivo.images?.[0]?.original || "",
        recompensa: fugitivo.reward_text || "",
        enlace: fugitivo.url || ""
    };

    const form = document.createElement("div");
    const vistaPrevia = document.createElement("img");
    vistaPrevia.src = objetoEditable.imagen;
    vistaPrevia.style.width = "250px";
    vistaPrevia.style.borderRadius = "10px";
    vistaPrevia.style.marginBottom = "15px";

    detalleDiv.appendChild(vistaPrevia);

    const json = document.createElement("pre");
    json.textContent = JSON.stringify(objetoEditable, null, 2);

    const campos = [
        { key: "titulo", label: "Título" },
        { key: "descripcion", label: "Descripción" },
        { key: "imagen", label: "URL Imagen" },
        { key: "recompensa", label: "Recompensa" },
        { key: "enlace", label: "Enlace Oficial" }
    ];

    campos.forEach(({ key, label }) => {
        const p = document.createElement("p");
        p.textContent = label;

        const input = document.createElement("input");
        input.value = objetoEditable[key];
        input.style.width = "100%";

        // Cuando edita el campo → se actualiza JSON y vista previa
        input.oninput = () => {
            objetoEditable[key] = input.value;
            json.textContent = JSON.stringify(objetoEditable, null, 2);

            if (key === "imagen") {
                vistaPrevia.src = input.value;
            }
        };

        form.appendChild(p);
        form.appendChild(input);
    });

    // Botón guardar en Firebase
    const botonGuardar = document.createElement("button");
    botonGuardar.textContent = "Guardar en Firebase";
    botonGuardar.style.marginTop = "15px";

    botonGuardar.onclick = async () => {
        try {
            await addDoc(collection(db, "fugitivos_fbi"), objetoEditable);
            alert(" Fugitivo guardado correctamente");
        } catch (err) {
            alert(" Error al guardar: " + err.message);
        }
    };

    detalleDiv.appendChild(form);
    detalleDiv.appendChild(botonGuardar);
    detalleDiv.appendChild(json);
}
