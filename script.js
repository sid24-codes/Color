const colorInput = document.getElementById("colorInput");
const applyBtn = document.getElementById("applyColor");
const colorDisplay = document.getElementById("colorDisplay");
const colorCode = document.getElementById("colorCode");
const copyBtn = document.getElementById("copyBtn");

applyBtn.addEventListener("click",function(){
    let selectedColor = colorInput.value;
    colorDisplay.style.backgroundColor = selectedColor;
    colorCode.innerText = selectedColor;
});

copyBtn.addEventListener("click",function(){
    navigator.clipboard.writeText(colorCode.innerText);
    alert("Color Copied!");
});