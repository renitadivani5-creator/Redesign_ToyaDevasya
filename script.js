const menuButton=document.querySelector(".menu-btn"),nav=document.querySelector(".nav");
menuButton.addEventListener("click",()=>{const open=nav.classList.toggle("open");menuButton.setAttribute("aria-expanded",String(open));menuButton.textContent=open?"×":"☰";});
document.querySelectorAll(".nav a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menuButton.setAttribute("aria-expanded","false");menuButton.textContent="☰";}));
document.querySelectorAll(".faq-list details").forEach(d=>d.addEventListener("toggle",()=>{const s=d.querySelector("summary span");if(s)s.textContent=d.open?"−":"＋";}));
