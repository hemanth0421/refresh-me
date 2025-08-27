var rn1 = Math.random();
rn1 *= 6;
rn1 = Math.floor(rn1)+1;

switch (rn1) {    
case 1:                         
	document.querySelector(".img1").setAttribute("src", "./images/dice1.png");     
	break;
case 2:                        
	document.querySelector(".img1").setAttribute("src", "./images/dice2.png"); 
	break;
case 3:                        
	document.querySelector(".img1").setAttribute("src", "./images/dice3.png"); 
	break;
case 4:                        
	document.querySelector(".img1").setAttribute("src", "./images/dice4.png"); 
	break;
case 5:                        
	document.querySelector(".img1").setAttribute("src", "./images/dice5.png"); 
	break;
case 6:                        
	document.querySelector(".img1").setAttribute("src", "./images/dice6.png"); 
	break;
default:            
	document.querySelector(".img1").setAttribute("src", "./images/dice6.png"); 
} 

var rn2 = Math.random();
rn2 *= 6;
rn2 = Math.floor(rn2)+1;

switch (rn2) {    
case 1:                         
	document.querySelector(".img2").setAttribute("src", "./images/dice1.png");     
	break;
case 2:                        
	document.querySelector(".img2").setAttribute("src", "./images/dice2.png"); 
	break;
case 3:                        
	document.querySelector(".img2").setAttribute("src", "./images/dice3.png"); 
	break;
case 4:                        
	document.querySelector(".img2").setAttribute("src", "./images/dice4.png"); 
	break;
case 5:                        
	document.querySelector(".img2").setAttribute("src", "./images/dice5.png"); 
	break;
case 6:                        
	document.querySelector(".img2").setAttribute("src", "./images/dice6.png"); 
	break;
default:            
	document.querySelector(".img2").setAttribute("src", "./images/dice6.png"); 
} 

if(rn1 == rn2){
    document.querySelector("h1").innerHTML = "<em>Draw!</em>";
}
else if(rn1 > rn2){
    document.querySelector("h1").innerHTML = "🏳️ Player 1 wins";
}

else{
    document.querySelector("h1").innerHTML = "Player 2 wins 🏳️";
}



