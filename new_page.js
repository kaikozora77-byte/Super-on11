const version = "0.1";

console.log("Super On11");

console.log(version);

document
.getElementById("newCareer")
.addEventListener("click",()=>{

alert("Nova Carreira");

});

document
.getElementById("continueCareer")
.addEventListener("click",()=>{

alert("Continuar");

});

document
.getElementById("settings")
.addEventListener("click",()=>{

alert("Configurações");

});
const clubs = [

{

id:1,

name:"Capital FC",

city:"Nova Capital",

overall:84,

money:25000000,

fans:"Gigante",

style:"Posse de bola"

},

{

id:2,

name:"Aurora SC",

city:"Aurora",

overall:82,

money:18000000,

fans:"Grande",

style:"Pressão Alta"

}

];
function calculateStrength(club){

return club.overall;

}

function playMatch(home,away){

let homeStrength = calculateStrength(home);

let awayStrength = calculateStrength(away);

let homeGoals = Math.floor(Math.random()*4);

let awayGoals = Math.floor(Math.random()*4);

return{

home:home.name,

away:away.name,

homeGoals,

awayGoals

};

}

let table=[];

function addPoints(team,points){

team.points+=points;

}
