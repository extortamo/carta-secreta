/*=========================================
            CONFIGURACION
=========================================*/

const correctPassword = "1407";
let input = "";

/*=========================================
            ELEMENTOS
=========================================*/

const passwordScreen = document.getElementById("passwordScreen");
const envelopeScreen = document.getElementById("envelopeScreen");
const letterScreen = document.getElementById("letterScreen");
const display = document.getElementById("inputDisplay");
const envelope = document.getElementById("envelope");
const music = document.getElementById("musica");
const musicPlayer = document.getElementById("musicPlayer");

/*=========================================
        INGRESAR NUMEROS
=========================================*/

function enterDigit(number){
    if(input.length >= 4) return;

    input += number;
    updateDisplay();

    if(input.length === 4){
        checkPassword();
    }
}

/*=========================================
        ACTUALIZAR DISPLAY
=========================================*/

function updateDisplay(){
    display.textContent = input.padEnd(4,"•");
}

/*=========================================
        VERIFICAR CONTRASENA
=========================================*/

function checkPassword(){
    if(input === correctPassword){
        unlockLetter();
    }else{
        wrongPassword();
    }
}

/*=========================================
        CONTRASENA INCORRECTA
=========================================*/

function wrongPassword(){
    setTimeout(()=>{
        alert("Contraseña incorrecta");
        input = "";
        updateDisplay();
    },300);
}

/*=========================================
        MUSICA
=========================================*/

function startMusic(){
    if(!music) return;

    music.volume = 0.6;

    const playPromise = music.play();

    if(playPromise){
        playPromise.catch(()=>{
            // El navegador puede bloquear el audio si no detecta el toque del usuario.
            if(musicPlayer){
                musicPlayer.classList.add("needs-tap");
            }
        });
    }
}

/*=========================================
        DESBLOQUEAR CARTA
=========================================*/

function unlockLetter(){
    passwordScreen.classList.remove("active");
    envelopeScreen.classList.add("active");

    if(musicPlayer){
        musicPlayer.style.display = "flex";
    }

    startMusic();

    setTimeout(openEnvelope,700);
}

/*=========================================
        ABRIR SOBRE
=========================================*/

function openEnvelope(){
    envelope.classList.add("open");
    setTimeout(showLetter,3300);
}

/*=========================================
        MOSTRAR CARTA
=========================================*/

function showLetter(){
    envelopeScreen.classList.remove("active");
    letterScreen.classList.add("active");

    const paper = letterScreen.querySelector(".paper");
    if(paper){
        paper.classList.add("show");
    }

    if(typeof startTyping === "function"){
        startTyping();
    }
}

