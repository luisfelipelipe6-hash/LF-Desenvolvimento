const menu=document.getElementById("menu-toggle");
const nav=document.getElementById("nav");
menu.addEventListener("click",()=>nav.classList.toggle("open"));
document.querySelectorAll("nav a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
document.getElementById("year").textContent=new Date().getFullYear();

// Vamos configurar seu WhatsApp antes de publicar.
const whatsapp="5500000000000";
const mensagem=encodeURIComponent("Olá! Vim pelo site da LF Desenvolvimento e gostaria de solicitar um orçamento.");
document.getElementById("whatsapp-button").href=`https://wa.me/${whatsapp}?text=${mensagem}`;
