/*======================================
        BOTON FINAL
======================================*/

loveButton.addEventListener("click",finishExperience);

function finishExperience(){
    explodeHearts();
    flashScreen();
    heartbeat();
    setTimeout(showFinalMessage,3500);
}

/*======================================
        FLASH
======================================*/

function flashScreen(){
    const flash=document.createElement("div");

    flash.style.position="fixed";
    flash.style.inset="0";
    flash.style.background="white";
    flash.style.opacity="0";
    flash.style.zIndex="9999";
    flash.style.transition=".6s";

    document.body.appendChild(flash);

    requestAnimationFrame(()=>{
        flash.style.opacity=".8";
    });

    setTimeout(()=>{
        flash.style.opacity="0";
    },300);

    setTimeout(()=>{
        flash.remove();
    },1000);
}

/*======================================
        LATIDO
======================================*/

function heartbeat(){
    document.querySelector(".paper").animate([
        {
            transform:"scale(1)"
        },
        {
            transform:"scale(1.025)"
        },
        {
            transform:"scale(1)"
        },
        {
            transform:"scale(1.025)"
        },
        {
            transform:"scale(1)"
        }
    ],{
        duration:1200
    });
}

/*======================================
        EXPLOSION
======================================*/

function explodeHearts(){
    for(let i=0;i<120;i++){
        createHeart();
    }
}

/*======================================
        FINAL
======================================*/

function showFinalMessage(){
    letterScreen.classList.remove("active");
    updateAnniversaryStats();
    setupMemoryAlbum();

    const final=document.getElementById("finalMessage");

    final.style.display="flex";
}

/*======================================
        CONTADORES
======================================*/

function updateAnniversaryStats(){
    const startDate=new Date(2025,6,14);
    const secondAnniversary=new Date(2027,6,14);
    const today=new Date();
    const currentDay=new Date(today.getFullYear(),today.getMonth(),today.getDate());
    const millisecondsPerDay=1000*60*60*24;

    const daysTogether=Math.max(0,Math.floor((currentDay-startDate)/millisecondsPerDay));
    const daysToSecond=Math.max(0,Math.ceil((secondAnniversary-currentDay)/millisecondsPerDay));

    setCounterText("daysTogether",daysTogether);
    setCounterText("nextAnniversaryDays",daysToSecond);
}

function setCounterText(id,value){
    const element=document.getElementById(id);

    if(element){
        element.textContent=value.toLocaleString("es-BO");
    }
}

/*======================================
        ALBUM DE RECUERDOS
======================================*/

let currentMemoryPhoto = 0;
let memoryAlbumReady = false;

function setupMemoryAlbum(){
    const stack=document.getElementById("photoStack");
    const photos=document.querySelectorAll(".memoryPhoto");
    const total=document.getElementById("totalPhotos");
    const signature=document.querySelector(".finalSignature");

    if(!stack || !photos.length) return;

    currentMemoryPhoto = 0;

    if(total){
        total.textContent=photos.length;
    }

    if(signature){
        signature.classList.remove("show");
    }

    updateMemoryAlbum();

    if(memoryAlbumReady) return;

    memoryAlbumReady = true;
    stack.addEventListener("click",showNextMemoryPhoto);
}

function showNextMemoryPhoto(){
    const photos=document.querySelectorAll(".memoryPhoto");
    const stack=document.getElementById("photoStack");

    if(!photos.length) return;

    if(currentMemoryPhoto < photos.length - 1){
        currentMemoryPhoto++;
        updateMemoryAlbum();
        animatePhotoStack(stack);
        return;
    }

    revealFinalSignature();
}

function updateMemoryAlbum(){
    const photos=document.querySelectorAll(".memoryPhoto");
    const current=document.getElementById("currentPhoto");

    photos.forEach((photo,index)=>{
        photo.classList.remove("active","nextOne","nextTwo","nextThree");

        const offset=index-currentMemoryPhoto;

        if(offset === 0) photo.classList.add("active");
        if(offset === 1) photo.classList.add("nextOne");
        if(offset === 2) photo.classList.add("nextTwo");
        if(offset === 3) photo.classList.add("nextThree");
    });

    if(current){
        current.textContent=currentMemoryPhoto + 1;
    }

    if(currentMemoryPhoto === photos.length - 1){
        revealFinalSignature();
    }
}

function animatePhotoStack(stack){
    if(!stack) return;

    stack.classList.remove("is-changing");
    void stack.offsetWidth;
    stack.classList.add("is-changing");

    setTimeout(()=>{
        stack.classList.remove("is-changing");
    },560);
}

function revealFinalSignature(){
    const signature=document.querySelector(".finalSignature");

    if(signature){
        signature.classList.add("show");
    }
}
