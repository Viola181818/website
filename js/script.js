const modal = document.getElementById("modal");

const openButtons =
document.querySelectorAll(".open-modal");

const closeButton =
document.querySelector(".close-modal");

openButtons.forEach(button => {

button.addEventListener("click", () => {

modal.classList.add("active");

});

});

closeButton.addEventListener("click", () => {

modal.classList.remove("active");

});

window.addEventListener("click", (e) => {

if(e.target === modal){

modal.classList.remove("active");

}

});

const form =
document.getElementById("signupForm");

form.addEventListener("submit",(e)=>{

e.preventDefault();

alert(
"Спасибо! Заявка отправлена."
);

modal.classList.remove("active");

form.reset();

});
const galleryImage =
document.getElementById("galleryImage");

const dots =
document.querySelectorAll(".dot");

const images = [

"img/hero1.jpg",
"img/hero2.jpg"

];

let current = 0;

function showSlide(index){

galleryImage.src =
images[index];

dots.forEach(dot=>{

dot.classList.remove("active");

});

dots[index].classList.add("active");

}

dots.forEach((dot,index)=>{

dot.addEventListener("click",()=>{

current=index;

showSlide(current);

});

});

setInterval(()=>{

current++;

if(current >= images.length){

current = 0;

}

showSlide(current);

},4000);
document
.querySelectorAll('a[href^="#"]')
.forEach(anchor=>{

anchor.addEventListener("click",function(e){

e.preventDefault();

document
.querySelector(
this.getAttribute("href")
)
.scrollIntoView({

behavior:"smooth"

});

});

});