// ===================== Datos iniciales =====================
const listaOrdenes = [
    { idOrden: 1, nombreCliente: "Ana", montoOrden: 120000 },
    { idOrden: 2, nombreCliente: "Luis", montoOrden: 80000 },
    { idOrden: 3, nombreCliente: "María", montoOrden: 150000 }
];

const tiemposProcesos = {
    tiempoVerificacion: 1500,
    tiempoProcesamiento: 2000,
    tiempoRegistro: 1000,
    tiempoNotificacion: 500
};

// ===================== Funciones Callbacks =====================
function verificarOrdenCallback(orden, callbackSiguiente) {
    setTimeout(() => {
        console.log(`Orden ${orden.idOrden} verificada`);
        callbackSiguiente(orden);
    }, tiemposProcesos.tiempoVerificacion);
}

function procesarOrdenCallback(orden, callbackSiguiente) {
    setTimeout(() => {
        console.log(`Orden ${orden.idOrden} procesada`);
        callbackSiguiente(orden);
    }, tiemposProcesos.tiempoProcesamiento);
}

function registrarOrdenCallback(orden, callbackSiguiente) {
    setTimeout(() => {
        console.log(`Orden ${orden.idOrden} registrada`);
        callbackSiguiente(orden);
    }, tiemposProcesos.tiempoRegistro);
}

function notificarClienteCallback(orden, callbackFinal) {
    setTimeout(() => {
        console.log(`Cliente ${orden.nombreCliente} notificado`);
        callbackFinal();
    }, tiemposProcesos.tiempoNotificacion);
}

// ===================== Funciones Promesas =====================
function verificarOrdenPromesa(orden) {
    return new Promise(resolve => {
        setTimeout(() => {
            console.log(`Orden ${orden.idOrden} verificada`);
            resolve(orden);
        }, tiemposProcesos.tiempoVerificacion);
    });
}

function procesarOrdenPromesa(orden) {
    return new Promise(resolve => {
        setTimeout(() => {
            console.log(`Orden ${orden.idOrden} procesada`);
            resolve(orden);
        }, tiemposProcesos.tiempoProcesamiento);
    });
}

function registrarOrdenPromesa(orden) {
    return new Promise(resolve => {
        setTimeout(() => {
            console.log(`Orden ${orden.idOrden} registrada`);
            resolve(orden);
        }, tiemposProcesos.tiempoRegistro);
    });
}

function notificarClientePromesa(orden) {
    return new Promise(resolve => {
        setTimeout(() => {
            console.log(`Cliente ${orden.nombreCliente} notificado`);
            resolve();
        }, tiemposProcesos.tiempoNotificacion);
    });
}

// ===================== Función Async/Await =====================
async function procesarOrdenAsync(orden) {
    console.log(`--- Iniciando procesamiento de la orden ${orden.idOrden} ---`);
    await verificarOrdenPromesa(orden);
    await procesarOrdenPromesa(orden);
    await registrarOrdenPromesa(orden);
    await notificarClientePromesa(orden);
    console.log(`Orden ${orden.idOrden} completada (Async/Await)`);
}

// ===================== Menú interactivo =====================
function mostrarMenu() {
    let opcionMenu = prompt(
`Centro de Procesamiento de Órdenes
Elige la versión a ejecutar:
1) Callbacks (una orden)
2) Promesas (una orden)
3) Async/Await Serie (todas las órdenes una detrás de otra)
4) Async/Await Paralelo (todas las órdenes al mismo tiempo)
5) Salir
> `
    );

    if (opcionMenu === "1") {
        console.log("=== Callbacks ===");
        verificarOrdenCallback(listaOrdenes[0], orden => {
            procesarOrdenCallback(orden, orden => {
                registrarOrdenCallback(orden, orden => {
                    notificarClienteCallback(orden, () => {
                        console.log("Orden completada (Callbacks)");
                        mostrarMenu();
                    });
                });
            });
        });

    } else if (opcionMenu === "2") {
        console.log("=== Promesas ===");
        verificarOrdenPromesa(listaOrdenes[0])
            .then(procesarOrdenPromesa)
            .then(registrarOrdenPromesa)
            .then(notificarClientePromesa)
            .then(() => {
                console.log("Orden completada (Promesas)");
                mostrarMenu();
            });

    } else if (opcionMenu === "3") {
        console.log("=== Async/Await Serie ===");
        (async () => {
            for (const orden of listaOrdenes) {
                await procesarOrdenAsync(orden);
            }
            console.log("Todas las órdenes completadas en serie");
            mostrarMenu();
        })();

    } else if (opcionMenu === "4") {
        console.log("=== Async/Await Paralelo ===");
        (async () => {
            await Promise.all(listaOrdenes.map(orden => procesarOrdenAsync(orden)));
            console.log("Todas las órdenes completadas en paralelo");
            mostrarMenu();
        })();

    } else if (opcionMenu === "5") {
        console.log("Saliendo del programa");
        alert("Programa finalizado");

    } else {
        alert("Opción inválida");
        mostrarMenu();
    }
}

// Inicia el menú
mostrarMenu();
