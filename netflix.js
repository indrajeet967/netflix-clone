const search = document.getElementById("search");

const cards = document.querySelectorAll(".card");

search.addEventListener("input", () => {

const value = search.value.toLowerCase();

cards.forEach(card => {

const title =
card.dataset.title.toLowerCase();

if(title.includes(value)){
card.classList.remove("hidden");
}
else{
card.classList.add("hidden");
}

});

});

const banners = [

{
title:"The Last Horizon",
desc:"A breathtaking sci-fi adventure."
},

{
title:"Shadow City",
desc:"Mystery and crime collide."
},

{
title:"Kingdom Rising",
desc:"A battle for the throne begins."
},

{
title:"Dark Code",
desc:"Hackers control the future."
}

];

let index = 0;

setInterval(() => {

index++;

if(index >= banners.length){
index = 0;
}

document.getElementById("bannerTitle").textContent =
banners[index].title;

document.getElementById("bannerDesc").textContent =
banners[index].desc;

},4000);

cards.forEach(card=>{

card.addEventListener("click",()=>{

document.getElementById("bannerTitle").textContent =
card.dataset.title;

document.querySelector(".banner").scrollIntoView({
behavior:"smooth"
});

});

});