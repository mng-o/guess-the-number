const letter = document.getElementById("letter");
const form = document.getElementById("zgadnij");
let value = 0;    
let x = Math.floor(Math.random() * 100) + 1;//randomowa liczba mathfloor zaokrągla w dół od 1 do 100

form.addEventListener("click", function(){
    if(letter.value == x){
        alert("Trafiona liczba!")
    }else if(letter.value < x){
        confirm("za mała liczba")
    }else if(letter.value > x){
        confirm("za duża liczba")
    }
})