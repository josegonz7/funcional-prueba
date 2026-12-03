// A. Inicializar página: 
function inicializar_datos() {
    atletas = [
        new Atleta("Jose", "Gonzalez", "Senior", 20, "100 metros", 15, 100.0),
        new Atleta("Carlos", "Jimenez", "Sub-18", 17, "400 metros", 16, 35.0),
        new Atleta("Carlos", "Jimenez", "Sub-18", 17, "400 metros", 16, 35.0),
        new Atleta("Ruben", "Salguero", "Sub-20", 18, "Maratón metros", 14, 44.0),
        new Atleta("Daniel", "Salvat", "Sub-20", 19, "1.500 metros", 7, 27.0),
        new Atleta("Mario", "Garcia", "Senior", 20, "Salto de longitud metros", 10, 30.0)
    ];
}

function imprimir_tabla(atletas) {
    const cuerpo_tabla = document.getElementById("cuerpo-tabla-atletas");
    vaciar_tabla();
    atletas.forEach(atleta => {
        const tr = document.createElement("tr");
        cuerpo_tabla.appendChild(tr);

        Object.values(atleta).forEach((dato) => {
            const td = document.createElement("td");
            td.textContent = dato;
            tr.appendChild(td);
        });
    });
    mostrar_informacion();
}

// B. Buscar atletas por categoría:
function filtrar_atletas(atletas) {
    const marca = document.getElementById("input-busqueda").value;
    const filtro = atletas.filter(atleta => atleta.categoria.trim().toUpperCase().includes(marca.toUpperCase()));
    imprimir_tabla(filtro);
    if (filtro.length == 0) {
        const cuerpo_tabla = document.getElementById("cuerpo-tabla-coches");
        const span = document.createElement("span");
        span.classList.add("mensaje-vacio");
        span.textContent = "No hay datos";
        cuerpo_tabla.appendChild(span);
    }
}

// C. Mostrar todos los atletas:
function mostrar_atletas(atletas) {
    imprimir_tabla(atletas);
    let inputBusqueda = document.getElementById("input-busqueda");
    inputBusqueda.value = "";
    let msgEst = document.getElementById("msg-estadisticas");
    msgEst.textContent = "";
}

// D. Calcular estadísticas del club:

function menor_edad(atletas) {

    let menor_edad = [];
    menor_edad.push(atletas.slice().sort((c1, c2) => c1.edad - c2.edad)[0]);


    imprimir_tabla(menor_edad);
}

function mayor_edad(atletas) {


    let mayor_edad = [];
    mayor_edad.push(atletas.slice().sort((c1, c2) => c2.edad - c1.edad)[0]);

    imprimir_tabla(mayor_edad);
}


function media(atletas) {

    let est = atletas.map(atleta => atleta.edad).reduce((ed, acum) => acum + ed);
    let mensaje = `El precio medio de los coches es ${est / atletas.length}`;
    let msgEst = document.getElementById("msg-estadisticas");
    msgEst.textContent = mensaje;

}

// E. Incorporar un nuevo atleta:
function inscribir_atleta(atletas) {
    let nombre = window.prompt("Introduce el nombre: ");
    let apellidos = window.prompt("Introduce el apellido: ");
    let categoria = window.prompt("Introduce la categoria: ");
    let edad = parseInt(window.prompt("Introduce la edad: "));
    let especialidad = window.prompt("Introduce la especialidad: ");
    let dorsal = parseInt(window.prompt("Introduce el dorsal: "));
    let marca = parseFloat(window.prompt("Introduce la marca"));

    let atletaNuevo = new Atleta(nombre, apellidos, categoria, edad, especialidad, dorsal, marca);
    atletas.push(atletaNuevo);
    imprimir_tabla(atletas);

}

// F. Dar de baja a un atleta:
function dar_de_baja(atletas) {
    let dorsal = window.prompt("Introduce el dorsal: ");
    let posEliminar = atletas.findIndex(atleta => atleta.dorsal == dorsal);
    atletas.splice(posEliminar, 1);
    imprimir_tabla(atletas);
}

// G. Ordenar los atletas:

function ordenar(criterio, atletas) {

    switch (criterio) {
        case "nombre":
            atletas.sort((c1, c2) => c1.nombre.localeCompare(c2.nombre));
            break;
        case "apellidos":
            atletas.sort((c1, c2) => c1.apellidos.localeCompare(c2.apellidos));
            break;
        case "categoria":
            atletas.sort((c1, c2) => c1.categoria - c2.categoria);
            break;
        case "edad":
            atletas.sort((c1, c2) => c1.edad - c2.edad);
            break;
        case "especialidad":
            atletas.sort((c1, c2) => c1.especialidad.localeCompare(c2.especialidad));
            break;
        case "dorsal":
            atletas.sort((c1, c2) => c1.dorsal - c2.dorsal);
            break;
        case "marca":
            atletas.sort((c1, c2) => c1.marca - c2.marca);
            break;
        default:
            console.error("Criterio no valido");
            break;

    }
    imprimir_tabla(atletas);
}

// H. Mostrar información del listado:

function mostrar_informacion(atletas) {
    let total;
    let cont = atletas.length;

    // atletas.forEach((atleta) => {
    //     if (atleta.includes(atleta)) {
    //         total++;
    //     }
    
    // });


    let mensaje = "se muestra " + cont + " de " + total + " atletas registrados";
    let msg = document.getElementById("msg-info");
    msg.textContent = mensaje;
}
// I. Mejorar las marcas personales:

function mejorar(atletas) {
    let tiempo = parseFloat(window.prompt("cuanto quieres mejorar"));
    // marca * tiempo * 10 - marca
    atletas.forEach((atleta) => atleta.marca);
}

// J. Detectar atletas duplicados:
function eliminar_duplicados(atletas) {
    let unicos = [];
    let duplicados = [];

    atletas.forEach((atleta) => {
        if (!duplicados.includes(atleta.dorsal)) {
            duplicados.push(atleta.dorsal);
            unicos.push(atleta);
        }
    });

    if (unicos.length < atletas.length) {
        atletas = unicos;
        imprimir_tabla(atletas);
    }
}

// K. Vaciar el registro de atletas:
function vaciar_tabla() {
    const cuerpo_tabla = document.getElementById("cuerpo-tabla-atletas");
    cuerpo_tabla.textContent = "";
}