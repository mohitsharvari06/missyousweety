// ======================================
// Typewriter Effect
// ======================================

const text = "I Miss You More Than Words Can Say ❤️";
const typing = document.getElementById("typing");

let index = 0;

function typeWriter() {
    if (index < text.length) {
        typing.innerHTML += text.charAt(index);
        index++;
        setTimeout(typeWriter, 80);
    }
}

window.onload = () => {
    typeWriter();
};

// ======================================
// Open My Heart Button
// ======================================

const startBtn = document.getElementById("startBtn");
const hiddenSections = document.querySelectorAll(".hidden");
const music = document.getElementById("music");

startBtn.addEventListener("click", () => {

    hiddenSections.forEach(section => {
        section.style.display = "flex";
    });

    startBtn.style.display = "none";

    // Try playing music (works if song.mp3 exists)
    music.play().catch(() => {
        console.log("Music autoplay blocked.");
    });

    // Smooth scroll to love letter
    document.getElementById("letter").scrollIntoView({
        behavior: "smooth"
    });

});

// ======================================
// Emergency Hug Button
// ======================================

const hugBtn = document.getElementById("hugBtn");
const hugMessage = document.getElementById("hugMessage");

hugBtn.addEventListener("click", () => {

    hugMessage.style.display = "block";

    hugMessage.innerHTML = `
        <h2>🤗</h2>
        <h3>Virtual Hug Sent!</h3>

        <p>████████████ 100%</p>

        <p>Mission Complete ❤️</p>

        <p>
        Imagine I'm hugging you tightly right now.
        I miss you so much.
        </p>

        <p>
        Come back soon...
        I'm waiting for you. ❤️
        </p>
    `;

});

// ======================================
// Love Button
// ======================================

const loveBtn = document.getElementById("loveBtn");
const loveText = document.getElementById("loveText");

const messages = [

"More than yesterday ❤️",

"Less than tomorrow ❤️",

"More than every kilometer between us 🌍",

"More than all the stars in the sky ✨",

"Infinity isn't enough to measure my love ♾️",

"You are my favorite person ❤️",

"I'll always choose you 💕",

"No distance can change how much I love you ❤️"

];

loveBtn.addEventListener("click", () => {

    const random = Math.floor(Math.random() * messages.length);

    loveText.innerHTML = messages[random];

});

// ======================================
// Heart Click Easter Egg
// ======================================

let clicks = 0;

document.body.addEventListener("click", () => {

    clicks++;

    if(clicks === 20){

        alert(
`💖 Secret Message 💖

If you're reading this...

I hope you know how lucky I feel to have you.

No matter how far apart we are,
my heart is always with you.

I love you forever. ❤️`
        );

    }

});

// ======================================
// Floating Hearts on Click
// ======================================

document.addEventListener("click", function(e){

    const heart = document.createElement("div");

    heart.innerHTML = "❤️";

    heart.style.position = "fixed";
    heart.style.left = e.clientX + "px";
    heart.style.top = e.clientY + "px";
    heart.style.fontSize = "24px";
    heart.style.pointerEvents = "none";
    heart.style.transition = "all 2s ease";
    heart.style.zIndex = "9999";

    document.body.appendChild(heart);

    setTimeout(() => {

        heart.style.transform = "translateY(-120px)";
        heart.style.opacity = "0";

    },50);

    setTimeout(() => {

        heart.remove();

    },2000);

});

// ======================================
// Console Surprise ❤️
// ======================================

console.log(`
❤️ Hello Love ❤️

If you're reading this...

Your girlfriend worked hard
to make this little surprise for you.

Never forget...

Someone in India loves you
more than words can explain.

❤️
`);
const meetDate = new Date("August 06, 2026 00:00:00").getTime();

setInterval(function(){

const now = new Date().getTime();

const distance = meetDate - now;

const days = Math.floor(distance / (1000*60*60*24));

if(document.getElementById("countdown")){
document.getElementById("countdown").innerHTML =
days + " Days ❤️";
}

},1000);