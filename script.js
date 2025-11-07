let music = new Audio('music.mp3');
let audioTurn = new Audio('ting.mp3');
let gameOver = new Audio('gameover.mp3');
let turn = "X"; 
let gameover=false;

// function to check win 
const changeTurn = () => {
    return turn === "X" ? "0" : "X";
};

// function to check for win win 
const checkWin = () => {
    let boxTexts =document.querySelectorAll(".box-text");
    let wins =[
        [0,1,2,3,5,0],
        [3,4,5,3,15,0],
        [6,7,8,3,25,0],
        [0,3,6,-7,15,90],
        [1,4,7,3,15,90],
        [2,5,8,13,15,90],
        [0,4,8,3,15,45],
        [2,4,6,2,15,135]
    ];
    wins.forEach((e)=>{
        if(boxTexts[e[0]].innerText===boxTexts[e[1]].innerText && boxTexts[e[1]].innerText===boxTexts[e[2]].innerText && (boxTexts[e[0]].innerText!=="")){
            document.querySelector('.info').innerText=`conguralations ${boxTexts[e[0]].innerText} won`
        gameover=turn;
        document.querySelector('.imgbox').getElementsByTagName('img')[0].style.width='14vw'
        document.querySelector('.line').style.transform=`translate(${e[3]}vw,${e[4]}vw) rotate(${e[5]}deg)`
        document.querySelector('.line').style.width='25vw'
        };

    });
};

// main logic

// music.play();
let boxes = document.querySelectorAll(".box");
Array.from(boxes).forEach(element => {
    let boxText = element.querySelector(".box-text");
    element.addEventListener('click', () => {
        if(boxText.innerText === '') {
            boxText.innerText = turn;

            audioTurn.pause();
            audioTurn.currentTime = 0;
            audioTurn.play();

            turn=changeTurn();
            checkWin();
            if(!gameover){
                document.querySelector('.info').innerText = `Turn for ${turn}`;
            }
        }
    })
});

// reset button logic
reset.addEventListener('click', ()=>{
    let boxtexts= document.querySelectorAll(".box-text");
    Array.from(boxtexts).forEach(element => {
        element.innerText="";
    });
    turn="X";
    gameOver=false;
    document.querySelector('.info').innerText = `Turn for ${turn}`;
    document.querySelector('.imgbox').getElementsByTagName('img')[0].style.width='0vw'
    document.querySelector('.line').style.width='0vw'
})


