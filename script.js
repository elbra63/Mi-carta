
// ==========================================
// 1. ELEMENTOS DE LA PAGINA
// ==========================================

const login = document.getElementById("login");
const misterio = document.getElementById("misterio");
const celebracion = document.getElementById("celebracion");

const password = document.getElementById("password");
const entrar = document.getElementById("entrar");
const error = document.getElementById("error");

const contadorToques = document.getElementById("contadorToques");

const canvas = document.getElementById("fuegos");
const ctx = canvas.getContext("2d");

const nombre = document.getElementById("nombre");

const zonaMensaje = document.getElementById("zonaMensaje");
const letrasMensaje = document.getElementById("letrasMensaje");
const instruccion = document.getElementById("instruccion");

const mensajeFinal = document.getElementById("mensajeFinal");


// ==========================================
// 2. CONFIGURACION INICIAL
// ==========================================

let toques = 0;
let celebracionIniciada = false;
let mensajeArmado = false;
let animacionNombreIniciada = false;

let particulas = [];
let temporizadores = [];

mensajeFinal.classList.add("oculta");


// ==========================================
// 3. CONTRASEÑA
// ==========================================

function comprobarPassword() {

    if (password.value === "Shami") {

        login.classList.add("oculta");
        misterio.classList.remove("oculta");

        password.value = "";

        error.textContent = "";

    } else {

        error.textContent = "Contraseña incorrecta ❤️";

        password.value = "";

    }

}

entrar.addEventListener("click", comprobarPassword);

password.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        comprobarPassword();
    }

});


// ==========================================
// 4. CONTAR LOS TRES TOQUES
// ==========================================

misterio.addEventListener("pointerdown", function(event) {

    event.preventDefault();

    toques++;

    if (toques === 1) {
        contadorToques.textContent = " ";
    }

    if (toques >= 3) {
        iniciarCelebracion();
    }

});


// ==========================================
// 5. PREPARAR EL CANVAS
// ==========================================

function ajustarCanvas() {

    const proporcion = window.devicePixelRatio || 1;

    canvas.width = window.innerWidth * proporcion;
    canvas.height = window.innerHeight * proporcion;

    canvas.style.width = window.innerWidth + "px";
    canvas.style.height = window.innerHeight + "px";

    ctx.setTransform(proporcion, 0, 0, proporcion, 0, 0);

}

ajustarCanvas();

window.addEventListener("resize", ajustarCanvas);


// ==========================================
// 6. CREAR EXPLOSIONES
// ==========================================

function crearExplosion(x, y) {

    const colores = [
        "#ff4081",
        "#ff1744",
        "#ffd700",
        "#ffffff",
        "#ff80ab",
        "#00e5ff",
        "#ff9800"
    ];

    const cantidad = 110;

    for (let i = 0; i < cantidad; i++) {

        const angulo = Math.random() * Math.PI * 2;

        const velocidad = Math.random() * 6 + 2;

        particulas.push({

            x: x,
            y: y,

            vx: Math.cos(angulo) * velocidad,
            vy: Math.sin(angulo) * velocidad,

            vida: 100,

            color: colores[
                Math.floor(Math.random() * colores.length)
            ],

            radio: Math.random() * 3 + 1.5

        });

    }

}


// ==========================================
// 7. ANIMAR LOS FUEGOS ARTIFICIALES
// ==========================================

function animarFuegos() {

    ctx.clearRect(
        0,
        0,
        window.innerWidth,
        window.innerHeight
    );

    for (let i = particulas.length - 1; i >= 0; i--) {

        const p = particulas[i];

        p.x += p.vx;
        p.y += p.vy;

        p.vy += 0.035;

        p.vx *= 0.99;

        p.vida--;

        ctx.globalAlpha = Math.max(0, p.vida / 100);

        ctx.beginPath();

        ctx.arc(
            p.x,
            p.y,
            p.radio,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = p.color;

        ctx.shadowBlur = 15;
        ctx.shadowColor = p.color;

        ctx.fill();

        if (p.vida <= 0) {
            particulas.splice(i, 1);
        }

    }

    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;

    requestAnimationFrame(animarFuegos);

}

animarFuegos();


// ==========================================
// 8. PRIMERA EXPLOSION Y CADENA
// ==========================================

function iniciarFuegos() {

    // PRIMERA Y UNICA EXPLOSION INICIAL

    crearExplosion(
        window.innerWidth / 2,
        window.innerHeight / 2
    );

    // ESPERAR ANTES DE INICIAR LAS DEMAS

    const espera = setTimeout(function() {

        let cantidad = 0;

        const cadena = setInterval(function() {

            const x = Math.random() * window.innerWidth;

            const y = Math.random() * window.innerHeight * 0.65;

            crearExplosion(x, y);

            cantidad++;

            // PRIMERA RONDA DE EXPLOSIONES

            if (cantidad >= 18) {

                clearInterval(cadena);

                // EXPLOSIONES CONTINUAS

                const continuo = setInterval(function() {

                    const x = Math.random() * window.innerWidth;

                    const y = Math.random() * window.innerHeight * 0.65;

                    crearExplosion(x, y);

                }, 700);

                temporizadores.push(continuo);

            }

        }, 350);

        temporizadores.push(cadena);

    }, 1200);

    temporizadores.push(espera);

}


// ==========================================
// 9. ROSAS Y PETALOS FLOTANTES
// ==========================================

function iniciarRosas() {

    const intervalo = setInterval(function() {

        const rosa = document.createElement("div");

        rosa.textContent = Math.random() > 0.5 ? "🌹" : "🌸";

        rosa.style.position = "fixed";

        rosa.style.left = Math.random() * 100 + "vw";

        rosa.style.top = "-50px";

        rosa.style.fontSize = Math.random() * 25 + 20 + "px";

        rosa.style.zIndex = "2";

        rosa.style.pointerEvents = "none";

        const duracion = Math.random() * 4 + 5;

        rosa.style.transition =
            `transform ${duracion}s linear, opacity ${duracion}s`;

        celebracion.appendChild(rosa);

        requestAnimationFrame(function() {

            rosa.style.transform =
                `translateY(${window.innerHeight + 100}px) rotate(720deg)`;

            rosa.style.opacity = "0";

        });

        setTimeout(function() {

            rosa.remove();

        }, duracion * 1000);

    }, 300);

    temporizadores.push(intervalo);

}


// ==========================================
// 10. NOMBRE SHAMI REBOTANDO
// ==========================================

function moverNombre() {

    if (animacionNombreIniciada) {
        return;
    }

    animacionNombreIniciada = true;

    let x = 30;
    let y = 30;

    let velocidadX = 3.5;
    let velocidadY = 2.8;

    function animarNombre() {

        const ancho = nombre.offsetWidth;
        const alto = nombre.offsetHeight;

        const maxX = Math.max(0, window.innerWidth - ancho);
        const maxY = Math.max(0, window.innerHeight - alto);

        x += velocidadX;
        y += velocidadY;

        if (x <= 0 || x >= maxX) {
            velocidadX *= -1;
        }

        if (y <= 0 || y >= maxY) {
            velocidadY *= -1;
        }

        x = Math.max(0, Math.min(x, maxX));
        y = Math.max(0, Math.min(y, maxY));

        nombre.style.left = x + "px";
        nombre.style.top = y + "px";

        requestAnimationFrame(animarNombre);

    }

    animarNombre();

}


// ==========================================
// 11. CREAR LAS LETRAS DEL MENSAJE
// ==========================================

const frase = "Tu quieres acompañarme en esta travesía";

function crearLetras() {

    letrasMensaje.innerHTML = "";

    for (let i = 0; i < frase.length; i++) {

        const caracter = frase[i];

        const elemento = document.createElement("span");

        elemento.classList.add("letra");

        elemento.textContent = caracter;

        // POSICIONES ALEATORIAS

        elemento.style.setProperty(
            "--x",
            (Math.random() * 500 - 250) + "px"
        );

        elemento.style.setProperty(
            "--y",
            (Math.random() * 400 - 200) + "px"
        );

        elemento.style.setProperty(
            "--x2",
            (Math.random() * 500 - 250) + "px"
        );

        elemento.style.setProperty(
            "--y2",
            (Math.random() * 400 - 200) + "px"
        );

        elemento.style.setProperty(
            "--rotacion",
            (Math.random() * 360 - 180) + "deg"
        );

        elemento.style.setProperty(
            "--rotacion2",
            (Math.random() * 360 - 180) + "deg"
        );

        elemento.style.setProperty(
            "--duracion",
            (Math.random() * 2 + 2) + "s"
        );

        elemento.style.setProperty(
            "--retraso",
            (Math.random() * 2) + "s"
        );

        letrasMensaje.appendChild(elemento);

    }

}


// ==========================================
// 12. JUNTAR TODAS LAS LETRAS
// ==========================================

function revelarMensaje() {

    if (mensajeArmado) {
        return;
    }

    mensajeArmado = true;

    zonaMensaje.classList.add("armado");

    instruccion.textContent = "❤️";

    // MOSTRAR MENSAJE FINAL

    setTimeout(function() {

        mensajeFinal.classList.remove("oculta");

    }, 2000);

}


// ==========================================
// 13. TOCAR LA PANTALLA PARA REVELAR
// ==========================================

celebracion.addEventListener("pointerdown", function() {

    revelarMensaje();

});


// ==========================================
// 14. INICIAR TODA LA CELEBRACION
// ==========================================

function iniciarCelebracion() {

    if (celebracionIniciada) {
        return;
    }

    celebracionIniciada = true;

    // MOSTRAR LA CELEBRACION

    misterio.classList.add("oculta");

    celebracion.classList.remove("oculta");

    // PREPARAR EL MENSAJE DISPERSO

    crearLetras();

    // PRIMERO: UNA EXPLOSION

    iniciarFuegos();

    // ROSAS

    iniciarRosas();

    // DESPUES APARECE SHAMI

    const aparicion = setTimeout(function() {

        moverNombre();

    }, 1800);

    temporizadores.push(aparicion);

}
