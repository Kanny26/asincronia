// Simular un proceso de “consulta de usuario”, que requiere:
// 1. “Buscar usuario” (promesa de 1 segundo)
// 2. “Consultar permisos” (promesa de 2 segundos)
// 3. “Generar reporte final” (promesa de 1 segundo) Realizarlo en tres versiones:
// • Con callbacks
// • Con promesas
// • Con async/await
// Meta: identificar ventajas y desventajas reales de cada técnica.

// CON CALLBACK 
// Función para "Buscar usuario"
function buscarUsuario(callback) {
    setTimeout(() => {
        console.log("Usuario encontrado");
        callback({ nombre: "stephany", id: 1 });
    }, 1000);
}

// Función para "Consultar permisos"
function consultarPermisos(usuario, callback) {
    setTimeout(() => {
        console.log("Permisos consultados");
        callback({ ...usuario, permisos: ["lectura", "escritura"] });
    }, 2000);
}

// Función para "Generar reporte final"
function generarReporte(usuario, callback) {
    setTimeout(() => {
        console.log("Reporte generado:", usuario);
        callback();
    }, 1000);
}

// Encadenamiento de callbacks
buscarUsuario(usuario => {
    consultarPermisos(usuario, usuarioConPermisos => {
        generarReporte(usuarioConPermisos, () => {
            console.log("Proceso finalizado (callbacks)");
        });
    });
});

// CON PROMESAS
function buscarUsuario() {
    return new Promise(resolve => {
        setTimeout(() => {
            console.log("Usuario encontrado");
            resolve({ nombre: "stephany", id: 1 });
        }, 1000);
    });
}

// Función "Consultar permisos" como promesa
function consultarPermisos(usuario) {
    return new Promise(resolve => {
        setTimeout(() => {
            console.log("Permisos consultados");
            resolve({ ...usuario, permisos: ["lectura", "escritura"] });
        }, 2000);
    });
}

// Función "Generar reporte" como promesa
function generarReporte(usuario) {
    return new Promise(resolve => {
        setTimeout(() => {
            console.log("Reporte generado:", usuario);
            resolve();
        }, 1000);
    });
}

// // Encadenamiento de promesas
// buscarUsuario()
//     .then(consultarPermisos)
//     .then(generarReporte)
//     .then(() => console.log("Proceso finalizado (promesas)"));


// CON async/await

async function procesoUsuario() {
    console.log("Inicio del proceso async/await");

    try {
        const usuario = await buscarUsuario();            // espera 1 segundo
        const usuarioConPermisos = await consultarPermisos(usuario); // espera 2 segundos
        await generarReporte(usuarioConPermisos);         // espera 1 segundo
        console.log("Proceso finalizado (async/await)");
    } catch (error) {
        console.log("Ocurrió un error:", error);
    }
}

// Llamamos a la función async
procesoUsuario();
