/*=========================================
        CONTENEDORES
=========================================*/

const heartsContainer = document.getElementById("hearts");
const petalsContainer = document.getElementById("petals");

/*=========================================
        CORAZONES
=========================================*/

function createHeart(){
    const heart = document.createElement("div");

    heart.className = "heart";
    heart.innerHTML = "❤";
    heart.style.left = Math.random()*100 + "%";
    heart.style.fontSize = (18 + Math.random()*25) + "px";
    heart.style.animationDuration = (6 + Math.random()*6) + "s";
    heart.style.opacity = .28 + Math.random()*.42;

    heartsContainer.appendChild(heart);

    setTimeout(()=>{
        heart.remove();
    },12000);
}

/*=========================================
        PETALOS
=========================================*/

function createPetal(){
    const petal = document.createElement("div");

    petal.className = "petal";
    petal.style.left = Math.random()*100 + "%";
    petal.style.animationDuration = (6 + Math.random()*5) + "s";
    petal.style.transform = "rotate("+(Math.random()*360)+"deg)";

    petalsContainer.appendChild(petal);

    setTimeout(()=>{
        petal.remove();
    },12000);
}

/*=========================================
        DESTELLOS
=========================================*/

function createSparkle(){
    const sparkle = document.createElement("div");

    sparkle.className = "sparkle";
    sparkle.style.left = Math.random()*100 + "%";
    sparkle.style.top = Math.random()*100 + "%";
    sparkle.style.animationDuration = (2 + Math.random()*2) + "s";

    document.body.appendChild(sparkle);

    setTimeout(()=>{
        sparkle.remove();
    },4000);
}

/*=========================================
        MOTOR
=========================================*/

let effectsStarted = false;

function startEffects(){
    if(effectsStarted) return;

    effectsStarted = true;

    setInterval(createHeart,700);
    setInterval(createPetal,450);
    setInterval(createSparkle,1200);
}
