let btn1 = document.getElementById('btn1');
let btn2 = document.getElementById('btn2');
let btn3 = document.getElementById('btn3');
let copyDiv = document.querySelector(".copyCode");
let copyBtn = document.getElementById("copyBtn");
let angleSlider = document.getElementById("angleSlider");
let angleValue = document.getElementById("angleValue");

let rgb1 = "#1e1203";
let rgb2 = "#e70b2b";
let direction = "to right";
let angle = 90;

const hexvalues = () => {
    let hexaValues = "0123456789abcdef";
    let colors = "#";
    for (let i = 0; i < 6; i++) {
        colors = colors + hexaValues[Math.floor(Math.random() * 16)];
    }
    return colors;
}

const getDirectionFromAngle = (angle) => {
    if (angle >= 315 || angle < 45) return "to top";
    if (angle >= 45 && angle < 135) return "to right";
    if (angle >= 135 && angle < 225) return "to bottom";
    return "to left";
};

const changeDirection = () => {
    angle = (angle + 90) % 360;

    angleSlider.value = angle;
    angleValue.innerText = angle;

    updateGradient();
};

const updateGradient = () => {
    document.body.style.backgroundImage =
        `linear-gradient(${angle}deg, ${rgb1}, ${rgb2})`;

    const dir = getDirectionFromAngle(angle);

    copyDiv.innerText =
        `background-image: linear-gradient(${angle}deg, ${rgb1}, ${rgb2});`;

    btn3.innerText = `${angle}° (${dir})`;
};

angleSlider.addEventListener("input", () => {
    angle = +angleSlider.value;
    angleValue.innerText = angle;
    updateGradient();
});


const handleButton1 = () => {
    rgb1 = hexvalues();
    btn1.innerText = rgb1;
    btn1.style.backgroundColor = rgb1;
    updateGradient();
};

const handleButton2 = () => {
    rgb2 = hexvalues();
    btn2.innerText = rgb2;
    btn2.style.backgroundColor = rgb2;
    updateGradient();
};

copyBtn.addEventListener("click", () => {
    navigator.clipboard.writeText(copyDiv.innerText);

    copyBtn.innerText = "Copied!";
    setTimeout(() => {
        copyBtn.innerText = "Copy";
    }, 1200);
});


btn1.addEventListener('click', handleButton1);
btn2.addEventListener('click', handleButton2);
btn3.addEventListener('click', changeDirection);   