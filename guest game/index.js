

let num = Math.floor(((Math.random()*100)+1));
let inputNum = (prompt("guess the right no."));
while(true){
if(num == inputNum){
    console.log(`congratulation's you guess the right no. ${num}`);
    break;
}
else if(inputNum === "quit"){
    console.log('your game is quit');
    break;
}
else if (num > inputNum){
     inputNum = prompt("you put lesser input. put the greater number");    
}

else if (num < inputNum){
     inputNum = prompt("you put greater input. put the lesser number");    
}

else{
     inputNum = prompt("you put wrong input");    
}
}