
const btnContent =document.getElementById('btn_content');
btnContent.onclick=getContent;

const content = document.getElementById("content");


function getContent() {
  const txt_content = document.getElementById("txt_content");
  content.innerHTML = txt_content.value;
  txt_content.value = "";
}

function getFontFamily() {
  const txt_family = document.getElementById("txt_family");
  content.style.fontFamily = txt_family.value;
}

function getFontSize() {
  const txt_size = document.getElementById("txt_size");
  content.style.fontSize = txt_size.value + "px";
}


function getColor() {
  const txt_color = document.getElementById("txt_color");
  content.style.color = txt_color.value;
}


function getBackground() {
  const txt_background = document.getElementById("txt_background");
  content.style.backgroundColor = txt_background.value;
}


function getShadow() {
  const txt_shadow = document.getElementById("txt_shadow");
  content.style.textShadow = txt_shadow.value;
}

// ===== BUTTON EVENTS =====
document.getElementById("btn_content").onclick = getContent;
document.getElementById("btn_family").onclick = getFontFamily;
document.getElementById("btn_size").onclick = getFontSize;
document.getElementById("btn_color").onclick = getColor;
document.getElementById("btn_background").onclick = getBackground;
document.getElementById("btn_shadow").onclick = getShadow;
