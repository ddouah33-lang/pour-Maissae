/* =====================================
   ELEMENTS
===================================== */

const giftScreen =
    document.getElementById("giftScreen");

const giftButton =
    document.getElementById("giftButton");

const flowerTunnel =
    document.getElementById("flowerTunnel");

const storyScreen =
    document.getElementById("storyScreen");

const loveScreen =
    document.getElementById("loveScreen");

const finalScreen =
    document.getElementById("finalScreen");

const storyNext =
    document.getElementById("storyNext");

const surpriseButton =
    document.getElementById("surpriseButton");

const finalButton =
    document.getElementById("finalButton");

const messageText =
    document.getElementById("messageText");

const musicButton =
    document.getElementById("musicButton");

const musicText =
    document.getElementById("musicText");


/* =====================================
   MESSAGES
===================================== */

const messages = [

    "Je voulais simplement créer un petit moment qui te fasse sourire. ❤️",

    "Tu es une personne vraiment spéciale, et tu mérites toutes les belles choses du monde. 🌸",

    "Parfois, il suffit d'une petite attention pour rendre une journée plus belle. ✨",

    "Alors j'ai créé ce petit univers, spécialement pour toi. 💖",

    "J'espère que cette surprise t'apportera un peu de douceur et beaucoup de bonheur. 🌷",

    "Et surtout, n'oublie jamais à quel point tu es précieuse. ❤️"

];


let messageIndex = 0;


/* =====================================
   MUSIQUE WEB AUDIO
===================================== */

let audioContext = null;

let masterGain = null;

let musicPlaying = false;

let musicTimer = null;


const melody = [

    261.63,
    329.63,
    392.00,
    329.63,

    293.66,
    349.23,
    440.00,
    349.23,

    261.63,
    329.63,
    392.00,
    523.25

];


function createAudio() {

    if (audioContext) {

        return;

    }


    const AudioContext =
        window.AudioContext ||
        window.webkitAudioContext;


    if (!AudioContext) {

        return;

    }


    audioContext =
        new AudioContext();


    masterGain =
        audioContext.createGain();


    masterGain.gain.value =
        0.04;


    masterGain.connect(
        audioContext.destination
    );

}


function playNote(
    frequency
) {

    if (!audioContext) {

        return;

    }


    const oscillator =
        audioContext.createOscillator();


    const gain =
        audioContext.createGain();


    oscillator.type =
        "sine";


    oscillator.frequency.value =
        frequency;


    const now =
        audioContext.currentTime;


    gain.gain.setValueAtTime(
        0,
        now
    );


    gain.gain.linearRampToValueAtTime(
        1,
        now + .1
    );


    gain.gain.exponentialRampToValueAtTime(
        .001,
        now + 1.5
    );


    oscillator.connect(gain);

    gain.connect(masterGain);


    oscillator.start(now);

    oscillator.stop(
        now + 1.5
    );

}


function playMelody() {

    if (!musicPlaying) {

        return;

    }


    melody.forEach(
        (note, index) => {

            setTimeout(
                () => {

                    if (
                        musicPlaying
                    ) {

                        playNote(note);

                    }

                },
                index * 650
            );

        }
    );


    musicTimer =
        setTimeout(
            playMelody,
            melody.length * 650
        );

}


function startMusic() {

    createAudio();


    if (!audioContext) {

        return;

    }


    if (
        audioContext.state ===
        "suspended"
    ) {

        audioContext.resume();

    }


    if (musicPlaying) {

        return;

    }


    musicPlaying = true;


    musicButton.innerHTML =
        "🔊";


    musicText.innerHTML =
        "Musique romantique";


    playMelody();

}


function stopMusic() {

    musicPlaying = false;


    clearTimeout(
        musicTimer
    );


    musicButton.innerHTML =
        "🔇";


    musicText.innerHTML =
        "Musique désactivée";

}


/* =====================================
   OUVERTURE DU CADEAU
===================================== */

giftButton.addEventListener(
    "click",
    () => {


        // La musique démarre
        // après le premier clic

        startMusic();


        // Cacher le cadeau

        giftScreen.classList.remove(
            "active"
        );


        // Afficher le tunnel

        flowerTunnel.classList.add(
            "active"
        );


        // Après l'animation
        // afficher l'histoire

        setTimeout(
            () => {


                flowerTunnel.classList.remove(
                    "active"
                );


                storyScreen.classList.add(
                    "active"
                );


            },
            3200
        );

    }
);


/* =====================================
   HISTOIRE
===================================== */

storyNext.addEventListener(
    "click",
    () => {


        storyScreen.classList.remove(
            "active"
        );


        loveScreen.classList.add(
            "active"
        );

    }
);


/* =====================================
   MESSAGES
===================================== */

surpriseButton.addEventListener(
    "click",
    (event) => {


        messageIndex++;


        if (
            messageIndex >=
            messages.length
        ) {

            messageIndex = 0;

        }


        messageText.style.opacity =
            "0";


        messageText.style.transform =
            "translateY(15px)";


        setTimeout(
            () => {


                messageText.innerHTML =
                    messages[
                        messageIndex
                    ];


                messageText.style.transition =
                    "all .7s ease";


                messageText.style.opacity =
                    "1";


                messageText.style.transform =
                    "translateY(0)";


            },
            200
        );


        // Explosion de coeurs

        createParticles(
            event.clientX,
            event.clientY
        );

    }
);


/* =====================================
   BOUTON MUSIQUE
===================================== */

musicButton.addEventListener(
    "click",
    () => {


        if (
            musicPlaying
        ) {

            stopMusic();

        } else {

            startMusic();

        }

    }
);


/* =====================================
   DERNIERE SURPRISE
===================================== */

finalButton.addEventListener(
    "click",
    (event) => {


        createParticles(
            event.clientX,
            event.clientY
        );


        setTimeout(
            () => {


                finalScreen.classList.remove(
                    "active"
                );


                giftScreen.classList.add(
                    "active"
                );


                // On change le texte
                // du cadeau

                document.querySelector(
                    ".small-text"
                ).innerHTML =
                    "Une dernière chose pour toi...";


                document.querySelector(
                    ".click-text"
                ).innerHTML =
                    "Parce que certaines histoires ne font que commencer ❤️";


                document.querySelector(
                    ".intro-content h1"
                ).innerHTML =
                    "À suivre, Maissae... ❤️";


            },
            700
        );

    }
);


/* =====================================
   PARTICULES
===================================== */

function createParticles(
    x,
    y
) {


    const symbols = [

        "💖",
        "💕",
        "❤️",
        "💗",
        "✨",
        "⭐",
        "🌸",
        "🌷"

    ];


    for (
        let i = 0;
        i < 35;
        i++
    ) {


        const particle =
            document.createElement(
                "div"
            );


        particle.className =
            "particle";


        particle.innerHTML =
            symbols[
                Math.floor(
                    Math.random() *
                    symbols.length
                )
            ];


        particle.style.left =
            x + "px";


        particle.style.top =
            y + "px";


        particle.style.setProperty(
            "--x",
            (
                Math.random() *
                500 -
                250
            ) + "px"
        );


        particle.style.setProperty(
            "--y",
            (
                Math.random() *
                500 -
                250
            ) + "px"
        );


        document.body.appendChild(
            particle
        );


        setTimeout(
            () => {

                particle.remove();

            },
            1700
        );

    }

}