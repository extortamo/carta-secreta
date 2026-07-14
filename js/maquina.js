/*=========================================
        TEXTO DE LA CARTA
=========================================*/

const message = `
Quiero que sepas lo inmensamente feliz que soy por tenerte en mi vida.
Desde el momento en que llegaste, todo comenzó a tener más sentido.
Tu sonrisa tiene la capacidad de alegrar incluso mis días más difíciles.

Gracias por acompañarme, por escucharme, por confiar en mí y por regalarme tantos momentos inolvidables.
A tu lado descubrí que el verdadero amor no se demuestra únicamente con palabras, sino con pequeños detalles, abrazos sinceros y el deseo constante de hacer feliz a la otra persona.
Cada día contigo es un regalo que nunca dejaré de agradecer.
Quiero seguir construyendo recuerdos contigo, seguir riendo, soñando y creciendo juntos.
Y aunque las palabras nunca serán suficientes para expresar todo lo que siento...

Solo quiero decirte algo más...
Te amo con todo mi corazón. ❤️`;

const typingText = document.getElementById("typingText");
let index = 0;
let letterHeartsTimer = null;

/*=========================================
        EFECTO ESCRIBIR
=========================================*/

function startTyping(){
    typingText.innerHTML = "";
    index = 0;
    startLetterHearts();
    writeLetter();
}

/*=========================================
        ESCRIBIR
=========================================*/

function writeLetter(){
    if(index >= message.length){
        finishLetter();
        return;
    }

    const character = message.charAt(index);

    if(character === "\n"){
        typingText.innerHTML += "<br>";
    }else{
        typingText.innerHTML += character;
    }

    index++;

    let speed = 35;

    if(character === ".") speed = 600;
    if(character === ",") speed = 180;
    if(character === "!") speed = 500;
    if(character === "?") speed = 500;
    if(character === "❤️") speed = 900;

    setTimeout(writeLetter,speed);
}

/*=========================================
        FINAL
=========================================*/

function finishLetter(){
    stopLetterHearts();
    showLoveButton();
}

/*=========================================
        CORAZONES EN LA CARTA
=========================================*/

function startLetterHearts(){
    if(letterHeartsTimer) return;

    createLetterHeartPetal();
    letterHeartsTimer = setInterval(createLetterHeartPetal,760);
}

function stopLetterHearts(){
    if(!letterHeartsTimer) return;

    clearInterval(letterHeartsTimer);
    letterHeartsTimer = null;
}

function createLetterHeartPetal(){
    const paper = document.querySelector("#letterScreen .paper");
    if(!paper) return;

    let layer = paper.querySelector(".letterHeartsLayer");

    if(!layer){
        layer = document.createElement("div");
        layer.className = "letterHeartsLayer";
        paper.prepend(layer);
    }

    const heart = document.createElement("span");
    const drift = (Math.random()*72 - 36).toFixed(0) + "px";

    heart.className = "letterHeartPetal";
    heart.textContent = Math.random() > .28 ? "❤" : "♡";
    heart.style.left = (8 + Math.random()*84) + "%";
    heart.style.fontSize = (13 + Math.random()*18) + "px";
    heart.style.animationDuration = (8 + Math.random()*5) + "s";
    heart.style.setProperty("--drift",drift);

    layer.appendChild(heart);

    setTimeout(()=>{
        heart.remove();
    },13000);
}

/*=========================================
        BOTON FINAL
=========================================*/

const loveButton = document.getElementById("loveButton");

function showLoveButton(){
    loveButton.style.display = "block";

    loveButton.animate([
        {
            opacity:0,
            transform:"translateY(40px)"
        },
        {
            opacity:1,
            transform:"translateY(0)"
        }
    ],{
        duration:1000,
        fill:"forwards"
    });
}
