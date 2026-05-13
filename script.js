console.log("NovaChain OS Online");

/* TERMINAL ROTATION */

const terminal = document.querySelector(".terminal");

const messages = [

  "> INITIALIZING NOVACHAIN OS...",
  "> CONNECTING TO SOLANA NETWORK...",
  "> SCANNING AI ECOSYSTEMS...",
  "> DETECTING AUTONOMOUS AGENTS...",
  "> LOADING SIMULATION LAYER...",
  "> ACCESSING INTELLIGENCE HUB...",
  "> NOVACHAIN SYSTEM ONLINE..."

];

let currentMessage = 0;

setInterval(() => {

  terminal.innerHTML = `
    ${messages[currentMessage]}
    <span class="blink">_</span>
  `;

  currentMessage++;

  if(currentMessage >= messages.length){
    currentMessage = 0;
  }

}, 3000);

/* NAVIGATION GLOW */

const navItems = document.querySelectorAll(".nav-links div");

navItems.forEach(item => {

  item.addEventListener("click", () => {

    navItems.forEach(nav => {
      nav.style.color = "#aaa";
    });

    item.style.color = "#00f0ff";

  });

});