let button=document.querySelectorAll(".btn");
let resetbutton=document.querySelector("#reset");
let newbutton=document.querySelector("#newbtn");
let msgc=document.querySelector(".msgcontainer");
let mes=document.querySelector("#msg");
let turno=true;//playero,playerX

const winPatterns=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
];
const resetGame=()=>{
    turno=true;
    enableButtons();
    msgc.classList.add("hide");
}
button.forEach((btn)=>{
btn.addEventListener("click",()=>{
console.log("box was clicked");
if(turno){
    btn.innerText="O";
    btn.style.color="blue";
    turno=false;
}
else{
    btn.innerText="X";
    btn.style.color="yellow";
    turno=true;
}
btn.disabled=true;
checkWinner();
});


});
const disableButtons=()=>{
for(let btn of button){
    btn.disabled=true;
}
}
const enableButtons=()=>{
    for(let btn of button){
        btn.disabled=false;
        btn.innerText="";
    }
    }
const showWinner=(winner)=>{
mes.innerText=`Congratulations ,Winner is ${winner}`;
msgc.classList.remove("hide");
disableButtons();
}
const checkWinner=()=>{
    for(let pattern of winPatterns){
        // console.log(pattern[0],pattern[1],pattern[2]);
            let pos1val=button[pattern[0]].innerText;
            let pos2val=button[pattern[1]].innerText;
            let pos3val=button[pattern[2]].innerText;
            if(pos1val!=="" && pos2val!=="" && pos3val!==""){
                if(pos1val===pos2val && pos2val===pos3val){
                  console.log("Winner",pos1val);  
                  showWinner(pos1val);
                }
            }     
    }
};
newbutton.addEventListener("click",resetGame);
resetbutton.addEventListener("click",resetGame);
if(pos1val!==pos2val && pos2val!==pos3val){
    console.log(" Game is Draw Try Again");
}