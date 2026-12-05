const SQUARE_COUNT = 3;
const TIMER_SPEED = 10;
const SPEED = 2;

//first square
const firstSquare = document.querySelector("#square");

firstSquare.style.left = "225px"; //width/2 - boxwidth/2
firstSquare.style.top = "175px";

firstSquare.addEventListener("click", ()=>{
    alert("OMG YOU CLICKED ME");
});

firstSquare.addEventListener("mouseover", ()=>{
    firstSquare.style.backgroundColor = getColor();
});

let box =document.querySelector("#box");
for (let i=0;i<SQUARE_COUNT; i++){
    let square = document.createElement("img");
    square.src= "laughing_man.jpg";
    square.alt="Catch the laughing man";
    square.className="square";
    square.style.left = "225px";
    square.style.top= "175px";
    box.appendChild(square);
    //
    square.addEventListener("mouseover", () => {
        square.src = "orochimaru.jpg";
    });
    square.addEventListener("mouseout", () => {
        square.src = "laughing_man.jpg";
    });
}

Array.from(box.children).forEach(
    (element) =>{
        let dx = SPEED*(Math.random()*2-1);
        let dy =SPEED*(Math.random()*2-1);
        let x = parseInt(element.style.left);
        let y = parseInt(element.style.top);
        setInterval(()=>{
        if(x<=0 || x >= 450){
            dx *=-1;
            element.style.borderColor = getColor();
            element.style.backgroundColor = getColor();
        }
        if(y<=0 || y>= 350){
            dy*=-1;
            element.style.borderColor = getColor();
            element.style.backgroundColor = getColor();
        }
        x = x+dx;
        y= y+dy;
        element.style.left = x+"px";
        element.style.top = y+"px";
        },TIMER_SPEED);
    }
);
    function getColor(){
        let colors = ["pink", "hotpink", "purple", "red", "blue", "violet", "green"];
        let index = parseInt(Math.random()*colors.length);

    return colors[index];
    }
