let pad = document.getElementById("sketchpad");

for (let i =0; i<2000;i++){
    let pixel = document.createElement("div");
    pixel.classList.add("pixel");
    pad.appendChild(pixel);
}