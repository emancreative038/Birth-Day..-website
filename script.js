//Welcome Message
window.onload = function () {
    alert( "Happy Birthday ! A special surprise is waiting for you")
}
//Floating Hearts
function createHeart(){
    const heart
    document.createElement("div")
    heart.classList.add("heart")
    heart.innerHTML = "❤"
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize=Math.random() * 20 + 20 + "px";
    document.body.appendChild(heart);
    setTimeout(() => {
        heart.remove();
    }, 8000);
}
setInterval(createHeart, 500);
//Button Click Animation
const buttons =
document.querySelectorAll(".btn");
buttons.forEach(button =>{
    this.style.transform =
    "scale(1)";
}, 150);
//Page Fade In 
document.body.style.opacity = "0";
window.addEventListener("load",() =>
{
document.body.style.transition =
"opacity 1.5s";
document.body.style.opacity="1";
});
//console Message
console.log("🎂 Happy Birthday Website loaded successfully!");
