let currentPlayer = 1;
let gameStarted = false;
const startBtn=document.querySelector('.start-btn');
const turnBtn=document.querySelector('.turn_btn');
const opponentBoard=document.querySelector('.opponent_play_area');
const playerBoard=document.querySelector('.player_play_area');
startBtn.addEventListener('click', startGame);
turnBtn.addEventListener('click', switchPlayer);

function createShip(length) {
    const ship = document.createElement('div');
    ship.classList.add('ship');
    
    for(let i=0;i<length;i++){
        const block = document.createElement('div');
        block.classList.add('ship-block');
        ship.appendChild(block);
    }
    return ship;
}

const ship3=createShip(3)
const ship4=createShip(4)
document.getElementById('ships').appendChild(ship3)
document.getElementById('ships').appendChild(ship4)

let draggedShip = null;

document.querySelectorAll('.ship').forEach(ship => {
    ship.setAttribute('draggable', true);

    ship.addEventListener('dragstart', () => {
        draggedShip = ship;
    })
})

const cells=document.querySelectorAll('.dot');

cells.forEach((cell,index) => {
    const x=index%7;
    const y=Math.floor(index/7);
    cell.dataset.x=x;
    cell.dataset.y=y;
})

document.querySelectorAll('.dot').forEach(cell => {
    cell.addEventListener('dragover', (e) => {
        e.preventDefault();
    })

    cell.addEventListener('drop', (e) => {
        const x = parseInt(cell.dataset.x);
        const y = parseInt(cell.dataset.y);
        PlaceShip(x,y)
    })
})

const placedShips = [];
function PlaceShip(x,y){
    const blocks=draggedShip.querySelectorAll('.ship-block');
    blocks.forEach((block,index) => {
        const newX=x+index-1;
        const newY=y;
        const target = document.querySelector(`.dot[data-x="${newX}"][data-y="${newY}"]`);
        if(target){
            target.classList.add('ship-block');
            placedShips.push({x:newX,y:newY});
        }
    })
}

function hideShips(){
    document.querySelectorAll('.ship').forEach(ship => {
        ship.style.display='none';
    })
}

function showShips(){
    document.querySelectorAll('.ship').forEach(ship => {
        ship.style.display='block';
    })
}

function switchPlayer(){
    if(currentPlayer==='player'){
        currentPlayer='opponent';
        hideShips();
    } else {
        currentPlayer='player';
        showShips();
    }
}

function startGame(){
    hideShips()
    enableAttacks()
    disablePlacement()
    gameStarted=true;
    currentPlayer=1;
    updateBoardVisibility();
    startBtn.disabled=true;
    opponentBoard.classList.add("hidden")
    location.reload();
    const ship_block=document.querySelectorAll('.ship-block');
    ship_block.style.backgroundColor='red';
}

document.querySelectorAll('.dot').forEach(ship => {
    ship.setAttribute('draggable',false);
})

function switchPlayer(){
    if(!gameStarted) return;
    if(currentPlayer===1){
        currentPlayer=2;
    } else {
        currentPlayer=1;
    }
}

function updateBoardVisibility(){
    const playerBoard=document.querySelector('.opponent_play_area');
    const opponentBoard=document.querySelector('.player_play_area');
    if(currentPlayer===1){
        playerBoard.style.display='block';
        opponentBoard.style.display='none';
    } else {
        playerBoard.style.display='none';
        opponentBoard.style.display='block';
    } 
}
console.log(placedShips)