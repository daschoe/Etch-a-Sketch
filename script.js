let pad = document.getElementById("sketchpad");

for (let i =0; i<2000;i++){
    let pixel = document.createElement("div");
    pixel.classList.add("pixel");
    pixel.addEventListener("mouseenter", changeColor)
    pad.appendChild(pixel);

}

function changeColor(e){
    e.target.style.backgroundColor = "blue";
    console.log("Mouse enter");
}