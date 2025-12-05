function mostrar(id) {
    // Oculta todas las secciones
    document.querySelectorAll(".seccion").forEach(s => s.classList.add("oculto"));

    // Limpiar juego
    const juego = document.getElementById("juego-frutas");
    const izq = document.getElementById("col-izq-frutas");
    const der = document.getElementById("col-der-frutas");

    // Eliminar título dinámico si existe
    const tituloJuego = document.getElementById("titulo-juego-frutas");
    if (tituloJuego) tituloJuego.remove();

    if (juego) {
        izq.innerHTML = "";
        der.innerHTML = "";
    }

    // Mostrar sección seleccionada
    const seccion = document.getElementById(id);
    seccion.classList.remove("oculto");

    // Generar juego y título solo si estamos en la sección de juego
    if (id === "juego-frutas") {
        const h2 = document.createElement("h2");
        h2.id = "titulo-juego-frutas";
        h2.textContent = "🎮 Une la fruta con su sombra";
        seccion.prepend(h2); // Insertar arriba del contenedor del juego

        generarJuegoFrutas();
    }
}


// =========================================
// 🔊 REPRODUCIR SONIDO
// =========================================
function playSound(id) {
    const audio = document.getElementById(id);
    if (audio) audio.play();
}

// =========================================
// 🎮 JUEGO: UNIR FRUTA CON SU SOMBRA
// =========================================
const frutas = [
    { id: 1, nombre: "Manzana", img: "img/manzana.jpg", sombra: "img/sombra m.png" },
    { id: 2, nombre: "Plátano", img: "img/platano.jpg", sombra: "img/s p.png" },
    { id: 3, nombre: "Uva", img: "img/uva.jpg", sombra: "img/s uva.png" },
    { id: 4, nombre: "Fresa", img: "img/fresa.jpg", sombra: "img/fresa m.png" }
];

function generarJuegoFrutas() {
    const izq = document.getElementById("col-izq-frutas");
    const der = document.getElementById("col-der-frutas");

    // Limpiar contenedores por si había algo
    izq.innerHTML = "";
    der.innerHTML = "";

    // Barajar frutas y sombras
    const frutasBarajadas = [...frutas].sort(() => Math.random() - 0.5);
    const sombrasBarajadas = [...frutas].sort(() => Math.random() - 0.5);

    // Crear divs de frutas
    frutasBarajadas.forEach(f => {
        const div = document.createElement("div");
        div.className = "item-fruta";
        div.dataset.id = f.id;
        div.innerHTML = `<img src="${f.img}" width="80"><br>${f.nombre}`;
        izq.appendChild(div);
    });

    // Crear divs de sombras
    sombrasBarajadas.forEach(f => {
        const div = document.createElement("div");
        div.className = "sombra-fruta";
        div.dataset.id = f.id;
        div.innerHTML = `<img src="${f.sombra}" width="80">`;
        der.appendChild(div);
    });

    // Lógica de selección
    let seleccion1 = null;
    let aciertos = 0;

    document.querySelectorAll(".item-fruta, .sombra-fruta").forEach(el => {
        el.onclick = () => {
            // Evitar seleccionar más de dos elementos
            if (!seleccion1) {
                seleccion1 = el;
                el.classList.add("seleccionado");
            } else {
                if (seleccion1.dataset.id === el.dataset.id && seleccion1 !== el) {
                    // Acierto
                    seleccion1.classList.add("acertado");
                    el.classList.add("acertado");
                    lanzarConfeti();
                    aciertos++;

                    // Si completó todas las frutas
                    if (aciertos === frutas.length) {
                        setTimeout(() => {
                            alert("🎉 ¡Muy bien! Completaste todas las frutas 🎉");
                            generarJuegoFrutas(); // reinicia juego automáticamente
                        }, 500);
                    }
                } else {
                    // Fallo
                    seleccion1.classList.remove("seleccionado");
                }
                seleccion1 = null;
            }
        };
    });
}

// =========================================
// 🎉 Confeti animado
// =========================================
function lanzarConfeti() {
    const emojis = ["🎉","✨","💖","🌟","🍀"];
    for (let i = 0; i < 20; i++) {
        const confeti = document.createElement("div");
        confeti.className = "confeti";
        confeti.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        confeti.style.left = Math.random() * 90 + "vw";
        confeti.style.fontSize = (Math.random() * 20 + 20) + "px";
        confeti.style.animationDuration = (Math.random() * 2 + 1.5) + "s";
        document.body.appendChild(confeti);
        setTimeout(() => confeti.remove(), 2500);
    }
}

// =========================================
// ⭐ SISTEMA DE COMENTARIOS
// =========================================
function guardarComentario() {
    const texto = document.getElementById("coment-text").value.trim();
    const estrellas = document.getElementById("coment-stars").value;

    if (texto === "") {
        alert("Por favor escribe un comentario.");
        return;
    }

    let comentarios = JSON.parse(localStorage.getItem("comentarios")) || [];

    const nuevoComentario = {
        texto: texto,
        estrellas: estrellas,
        fecha: new Date().toLocaleString()
    };

    comentarios.push(nuevoComentario);
    localStorage.setItem("comentarios", JSON.stringify(comentarios));

    mostrarComentarios();

    document.getElementById("coment-text").value = "";
    document.getElementById("coment-stars").value = "0";
}

function mostrarComentarios() {
    const contenedor = document.getElementById("lista-comentarios");
    contenedor.innerHTML = "";

    const comentarios = JSON.parse(localStorage.getItem("comentarios")) || [];

    comentarios.forEach(c => {
        const div = document.createElement("div");
        div.className = "comentario-box";
        div.innerHTML = `
            <p>${"⭐".repeat(c.estrellas)}</p>
            <p>${c.texto}</p>
            <small>${c.fecha}</small>
        `;
        contenedor.appendChild(div);
    });
}

// Cargar comentarios al inicio
window.onload = () => {
    mostrarComentarios();
};
