let pad = document.getElementById("sketchpad");
let reset = document.getElementById("reset");
reset.addEventListener("click", resetGrid);

function createGrid(sidePx){
    for (let i =0; i<(sidePx*sidePx);i++){
        let pixel = document.createElement("div");
        pixel.classList.add("pixel");
        pixel.addEventListener("mouseenter", changeColor)
        pad.appendChild(pixel);
    }
    pad.style.width = `${sidePx*16}px`;
}

function changeColor(e){
    // Get the current background-color value:
    const value = getComputedStyle(e.target).getPropertyValue("background-color");
    
    // Get all color components (alpha may not be there if = 1):
    const parts = value.match(/[\d.]+/g);
    console.log(parts);
    let change = 0.1;
    // If not touched:
    if (parts[0]!=0 && parts[1]!=0 && parts[2]!=0) {
        parts.push(0.1);
        parts[0] = 0;
        parts[1] = 0;
        parts[2] = 0;
        console.log("base color")
    }
    else if (parts.length===3){
        change = 0;
        console.log("fully black")
    }
    else{
        // Modify alpha:
        parts[3] = parseFloat(parts[3]) + change;
    }
    
    
    console.log(`rgba(${ parts.join(',') })`);
    // Apply new value:
    e.target.style.backgroundColor = `rgba(${ parts.join(',') })`;

    //e.target.style.backgroundColor = "blue";
}

function resetGrid(e){
    while (pad.firstChild) {
        pad.firstChild.remove()
    }
    let newSide = prompt("How many pixels should the square have?");
    if (newSide > 100)
        newSide=100;
    else if(newSide<10){
        newSide = 10;
    }
    createGrid(newSide);
}