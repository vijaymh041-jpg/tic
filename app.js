let cap = true;
let boxes = document.querySelectorAll(".game");
let reset = document.querySelector("#reset-button");
let comment = document.querySelector(".comment");
let newbtn = document.querySelector(".new");

const win_pattern = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];


const winner = ((win) => {
    comment.innerText = win + " is the winner";
    comment.classList.remove("hide");
})

const checkwinner = () =>{
    for(pattern of win_pattern){
        let posval1 = boxes[pattern[0]].innerText;
        let posval2 = boxes[pattern[1]].innerText;
        let posval3 = boxes[pattern[2]].innerText;
    if(posval1!="" && posval2!="" && posval3!=""){
        if(posval1==posval2 && posval2==posval3){
            console.log("winner is "+posval1);
            winner(posval1);
            boxes.forEach((element) => {
                element.disabled = true;
            })
        }
    }
}
}

boxes.forEach((element) => {
    element.addEventListener("click",() => {
        console.log("element was cicked");
        if(cap){
            element.innerText = "X";
            element.style.color = "red";
            element.style.backgroundColor =" #f0ac9a";
            cap = false;
        }
        else{
            element.innerText = "O";
            cap = true;
            element.style.color = "red";
            element.style.backgroundColor = "#8d7553";
        }
        element.disabled = true
        checkwinner();
    }); 
});

const clear = (() => { 
    boxes.forEach((element) => {
        element.innerText = "";
        element.disabled = false;
        element.style.backgroundColor = "#f0f0f0";
        comment.classList.add("hide");

    })
})

reset.addEventListener("click", clear);
newbtn.addEventListener("click", clear);



