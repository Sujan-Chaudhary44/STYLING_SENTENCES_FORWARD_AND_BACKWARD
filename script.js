const nameEl=document.getElementById("name");
const fullName="I am a Software Engineer"; //change this to your name
let index=6;
let isDeleting=false;
let speed=150; //typing speed

function typeEffect(){
    nameEl.textContent=fullName.substring(0,index);

    if (!isDeleting){
        if (index < fullName.length){
            index++;
        } else{
            isDeleting=true;
            speed=1000;
        }
    } else{
        if (index>6){
            index--;
        } else{
            isDeleting=false;
            speed=500;
        }
    }
    setTimeout(typeEffect,speed===1000 || speed===500 ? speed:150);
}
typeEffect();