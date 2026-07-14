/*=========================================
            ELEMENTOS
=========================================*/

const playButton = document.getElementById("playButton");
const volumeSlider = document.getElementById("volumeSlider");

/*=========================================
            VOLUMEN INICIAL
=========================================*/

if(music){
    music.volume = 0.6;
}

/*=========================================
        BOTON MUSICA
=========================================*/

playButton.addEventListener("click", () => {
    if(!music) return;

    if(music.paused){
        music.play().catch(()=>{});
    }else{
        music.pause();
    }
});

/*=========================================
            VOLUMEN
=========================================*/

volumeSlider.addEventListener("input", () => {
    if(music){
        music.volume = volumeSlider.value;
    }
});

/*=========================================
        ACTUALIZAR ICONO
=========================================*/

music.addEventListener("play", () => {
    playButton.textContent = "⏸";
    if(musicPlayer){
        musicPlayer.classList.remove("needs-tap");
    }
});

music.addEventListener("pause", () => {
    playButton.textContent = "▶";
});

music.addEventListener("ended", () => {
    playButton.textContent = "▶";
});

