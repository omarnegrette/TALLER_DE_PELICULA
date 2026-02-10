//---------variables globales----------//
let USUARIO = {
    admin: "admin123",
    usuario: "1234",
    demo: "demo"
};

let usuarioActual = null;
let peliculasglobales = [];
let peliculaEditandoId = null;

//------inicializacion de app---//
document.addEventListener("DOMContentLoaded", () => {
    inicializarApp(); //cargar aplicacion
    eventos(); //cargar evento
});

function cargarUsuarioRegistrado() {
    // obtener usuario de localstorage y agregar a la validacion usuario
    let usuarioRegistrado = JSON.parse(localStorage.getItem("usuarioRegistrado"));
    if (usuarioRegistrado) {
        Object.assign(USUARIO, usuarioRegistrado);
    }
}

//===== eventos del usuario ====//
function eventos() {
    //boton login
    document.querySelector("#formLogin").addEventListener("submit", login);
    //boton logout
    document.querySelector("#btnLogout").addEventListener("click", logout);
    //boton registro
    document.querySelector("#formRegistro").addEventListener("submit", registro);
    //link para volver al login
    document.querySelector("#linkLogin").addEventListener("click", (e) => {
        e.preventDefault();
        document.querySelector("#login-tab").click();
    });
    
    // Eventos de búsqueda y filtro
    document.querySelector("#inputBuscar").addEventListener("input", filtrarPeliculas);
    document.querySelector("#selectGenero").addEventListener("change", filtrarPeliculas);
    
    // Evento guardar película
    document.querySelector("#btnGuardarPelicula").addEventListener("click", guardarPelicula);
}

function inicializarApp() {
    ///cargar usuario registrado en localstorage
    cargarUsuarioRegistrado();

    //verificar si hay una usuario logeado
    let userlogged = localStorage.getItem("usuariologueado");
    if (userlogged) {
        usuarioActual = JSON.parse(userlogged);
        mostrarDashboard();
    }

    //cargar datos de peliculas de ejemplo la primera vez
    if(!localStorage.getItem("peliculas")){
        cargarDatosEjemplo();
    }
}

function login(e) {
    e.preventDefault();
    let user = document.getElementById("inputUser").value;
    let password = document.getElementById("inputPassword").value;

    if (USUARIO[user] && USUARIO[user] === password) {
        usuarioActual = user;
        localStorage.setItem("usuariologueado", JSON.stringify(user))
        mostrarDashboard();
        document.querySelector("#formLogin").reset();
    } else {
        alert("El usuario y contraseña no son válidos")
    }
}

function mostrarDashboard() {
    document.querySelector("#loginSection").style.display = "none";
    document.querySelector("#btnLogin").style.display = "none";
    document.querySelector("#dashboard").style.display = "block";
    document.querySelector("#btnLogout").style.display = "block";
    document.querySelector("#btnAgregar").style.display = "block";
    //cargar peliculas
    cargarPeliculas();
}

function mostrarLogin() {
    document.querySelector("#loginSection").style.display = "flex";
    document.querySelector("#btnLogin").style.display = "block";
    document.querySelector("#dashboard").style.display = "none";
    document.querySelector("#btnLogout").style.display = "none";
    document.querySelector("#btnAgregar").style.display = "none";
}

function logout() {
    let confirmar = confirm("¿Deseas cerrar sesión?");
    if (confirmar) {
        usuarioActual = null;
        localStorage.removeItem("usuariologueado")
        mostrarLogin();
        document.querySelector("#formLogin").reset();
    }
}

function registro(e) {
    e.preventDefault();
    let nombre = document.querySelector("#inputNombre").value.trim();
    let email = document.querySelector("#inputEmail").value.trim();
    let usuario = document.querySelector("#inputUserReg").value.trim();
    let password = document.querySelector("#inputPasswordReg").value.trim();
    let confirmpassword = document.querySelector("#inputConfirmPassword").value.trim();

    //validaciones
    if (!nombre || !email || !usuario || !password || !confirmpassword) {
        alert("Por favor completa todos los campos");
        return;
    }

    if (usuario.length < 4) {
        alert("El usuario debe contener mínimo 4 caracteres")
        return;
    }

    if (password.length < 6) {
        alert("La contraseña debe contener mínimo 6 caracteres");
        return;
    }

    if (password !== confirmpassword) {
        alert("Las contraseñas no coinciden");
        return;
    }

    if (USUARIO[usuario]) {
        alert("El usuario ya existe, elige otro")
        return;
    }

    USUARIO[usuario] = password; // agregar usuario a la lista
    //guardar en localstorage
    let usuarioRegistrado = JSON.parse(localStorage.getItem("usuarioRegistrado")) || {};
    usuarioRegistrado[usuario] = password;
    localStorage.setItem("usuarioRegistrado", JSON.stringify(usuarioRegistrado));

    //exito
    alert("Usuario " + usuario + " registrado con éxito 🤪");

    //limpiar formulario de registro
    document.querySelector("#formRegistro").reset();
    document.querySelector("#login-tab").click();
}

// peliculas de ejemplo
function cargarDatosEjemplo(){
    let peliculasEjemplo = [
        {
            id: 1,
            titulo: "Terminator",
            genero: "Ciencia Ficción",
            director: "James Cameron",
            ano: 1984,
            calificacion: 8.5,
            descripcion: "Terminator (1984) presenta a un implacable ciborg asesino enviado desde un futuro postapocalíptico para eliminar a una joven cuyo hijo será clave en la resistencia humana contra las máquinas.",
            imagen: "https://tse3.mm.bing.net/th/id/OIP.2nmdblJdRJ3GkRZLH-Jf8wHaEJ?rs=1&pid=ImgDetMain",
            fecha: new Date().toISOString()
        },
        {
            id: 2,
            titulo: "Zombis",
            genero: "Terror",
            director: "Omar Buelvas",
            ano: 2021,
            calificacion: 5.5,
            descripcion: "Una película de terror que te mantendrá al borde de tu asiento con zombis aterradores.",
            imagen: "https://www.themoviedb.org/t/p/original/AoOlCKSK1P8pN21bRenuggrVzn7.jpg",
            fecha: new Date().toISOString()
        },
        {
            id: 3,
            titulo: "Perros y Gatos",
            genero: "Comedia",
            director: "Lawrence Guterman",
            ano: 2001,
            calificacion: 6.5,
            descripcion: "Una divertida batalla entre perros y gatos por el control del mundo.",
            imagen: "https://www.lahiguera.net/cinemania/pelicula/9630/como_perros_y_gatos_la_patrulla_unida-cartel-9610.jpg",
            fecha: new Date().toISOString()
        }
    ];
    
    //guardar en localstorage
    localStorage.setItem("peliculas", JSON.stringify(peliculasEjemplo));
}

//--------cargar peliculas ----
function cargarPeliculas() {
    let peliculas = localStorage.getItem("peliculas");
    peliculasglobales = peliculas ? JSON.parse(peliculas) : [];
    renderizarGrid(peliculasglobales);
    renderizarSlider(peliculasglobales);
}   

function renderizarGrid(pelis){
    let grid = document.querySelector("#gridPeliculas");
    let sinResultados = document.querySelector("#sinResultados");

    if (pelis.length === 0){
        grid.innerHTML = "";
        sinResultados.style.display = "block";
        return;
    }

    sinResultados.style.display = "none";
    grid.innerHTML = pelis.map(p => 
        `
        <div class="col-md-6 col-lg-4 col-xl-3">
            <div class="movie-card">
                <img src="${p.imagen}" class="movie-image" alt="${p.titulo}" onerror="this.src='https://static.vecteezy.com/system/resources/previews/025/952/885/original/error-icon-design-free-vector.jpg'">
                <div class="movie-content">
                    <h5 class="movie-title">${p.titulo}</h5>
                    <span class="movie-genre">${p.genero}</span>
                    <div class="movie-meta"><b>${p.ano}</b> - ${p.director}</div>
                    <div class="movie-rating">⭐${p.calificacion}</div>
                    <div class="movie-description">${p.descripcion}</div>
                    <div class="movie-actions">
                        <button class="btn btn-info btn-sm" onclick="verDetalles(${p.id})">Ver Detalles</button>
                        <button class="btn btn-warning btn-sm" onclick="editarPelicula(${p.id})">Editar</button>
                        <button class="btn btn-danger btn-sm" onclick="eliminarPelicula(${p.id})">Eliminar</button>
                    </div>
                </div>
            </div>
        </div>
        `
    ).join("");
}

function renderizarSlider(pelis) {
    let carousel = document.querySelector("#carouselMovies");
    
    if (pelis.length === 0) {
        carousel.innerHTML = '<p class="text-white">No hay películas disponibles</p>';
        return;
    }
    
    // Mostrar las 6 películas más recientes
    let peliculasRecientes = pelis.slice(0, 6);
    
    carousel.innerHTML = peliculasRecientes.map(p => 
        `
        <div class="slider-movie-card" onclick="verDetalles(${p.id})">
            <img src="${p.imagen}" alt="${p.titulo}" onerror="this.src='https://static.vecteezy.com/system/resources/previews/025/952/885/original/error-icon-design-free-vector.jpg'">
            <div class="slider-movie-info">
                <h6 class="text-white">${p.titulo}</h6>
            </div>
        </div>
        `
    ).join("");
}

function scrollSlider(direction) {
    const carousel = document.querySelector("#carouselMovies");
    const scrollAmount = 200;
    carousel.scrollBy({
        left: direction * scrollAmount,
        behavior: 'smooth'
    });
}

function filtrarPeliculas() {
    let busqueda = document.querySelector("#inputBuscar").value.toLowerCase();
    let genero = document.querySelector("#selectGenero").value;
    
    let peliculasFiltradas = peliculasglobales.filter(p => {
        let coincideBusqueda = p.titulo.toLowerCase().includes(busqueda) ||
                               p.director.toLowerCase().includes(busqueda) ||
                               p.descripcion.toLowerCase().includes(busqueda);
        let coincideGenero = !genero || p.genero === genero;
        
        return coincideBusqueda && coincideGenero;
    });
    
    renderizarGrid(peliculasFiltradas);
}

function verDetalles(id) {
    let pelicula = peliculasglobales.find(p => p.id === id);
    if (!pelicula) return;
    
    document.querySelector("#detallesTitulo").textContent = pelicula.titulo;
    document.querySelector("#detallesImagen").src = pelicula.imagen;
    document.querySelector("#detallesGenero").textContent = pelicula.genero;
    document.querySelector("#detallesDirector").textContent = pelicula.director;
    document.querySelector("#detallesAno").textContent = pelicula.ano;
    document.querySelector("#detallesCalificacion").textContent = pelicula.calificacion;
    document.querySelector("#detallesDescripcion").textContent = pelicula.descripcion;
    
    let modal = new bootstrap.Modal(document.querySelector("#modalDetalles"));
    modal.show();
}

function editarPelicula(id) {
    let pelicula = peliculasglobales.find(p => p.id === id);
    if (!pelicula) return;
    
    peliculaEditandoId = id;
    
    document.querySelector("#modalTitulo").textContent = "Editar Película";
    document.querySelector("#inputTitulo").value = pelicula.titulo;
    document.querySelector("#inputGenero").value = pelicula.genero;
    document.querySelector("#inputDirector").value = pelicula.director;
    document.querySelector("#inputAno").value = pelicula.ano;
    document.querySelector("#inputCalificacion").value = pelicula.calificacion;
    document.querySelector("#inputDescripcion").value = pelicula.descripcion;
    document.querySelector("#inputImagen").value = pelicula.imagen;
    
    let modal = new bootstrap.Modal(document.querySelector("#modalPelicula"));
    modal.show();
}

function eliminarPelicula(id) {
    if (!confirm("¿Estás seguro de eliminar esta película?")) return;
    
    peliculasglobales = peliculasglobales.filter(p => p.id !== id);
    localStorage.setItem("peliculas", JSON.stringify(peliculasglobales));
    cargarPeliculas();
    alert("Película eliminada correctamente");
}

function guardarPelicula() {
    let titulo = document.querySelector("#inputTitulo").value.trim();
    let genero = document.querySelector("#inputGenero").value;
    let director = document.querySelector("#inputDirector").value.trim();
    let ano = parseInt(document.querySelector("#inputAno").value);
    let calificacion = parseFloat(document.querySelector("#inputCalificacion").value);
    let descripcion = document.querySelector("#inputDescripcion").value.trim();
    let imagen = document.querySelector("#inputImagen").value.trim();
    
    if (!titulo || !genero || !director || !ano || !calificacion || !descripcion || !imagen) {
        alert("Por favor completa todos los campos");
        return;
    }
    
    if (peliculaEditandoId) {
        // Editar película existente
        let index = peliculasglobales.findIndex(p => p.id === peliculaEditandoId);
        peliculasglobales[index] = {
            id: peliculaEditandoId,
            titulo,
            genero,
            director,
            ano,
            calificacion,
            descripcion,
            imagen,
            fecha: peliculasglobales[index].fecha
        };
        alert("Película actualizada correctamente");
    } else {
        // Agregar nueva película
        let nuevoId = peliculasglobales.length > 0 
            ? Math.max(...peliculasglobales.map(p => p.id)) + 1 
            : 1;
        
        let nuevaPelicula = {
            id: nuevoId,
            titulo,
            genero,
            director,
            ano,
            calificacion,
            descripcion,
            imagen,
            fecha: new Date().toISOString()
        };
        
        peliculasglobales.push(nuevaPelicula);
        alert("Película agregada correctamente");
    }
    
    localStorage.setItem("peliculas", JSON.stringify(peliculasglobales));
    cargarPeliculas();
    
    // Limpiar formulario y cerrar modal
    document.querySelector("#formPelicula").reset();
    peliculaEditandoId = null;
    document.querySelector("#modalTitulo").textContent = "Agregar Película";
    
    let modal = bootstrap.Modal.getInstance(document.querySelector("#modalPelicula"));
    modal.hide();
}

// Agregar evento para limpiar el formulario al abrir el modal de agregar
document.querySelector("#btnAgregar").addEventListener("click", () => {
    peliculaEditandoId = null;
    document.querySelector("#modalTitulo").textContent = "Agregar Película";
    document.querySelector("#formPelicula").reset();
});