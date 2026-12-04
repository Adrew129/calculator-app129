import { themes } from "../data/theme.js"
const knobSwitch = document.querySelector(".switch");
const knobPositions = ["flex-start", "center", "flex-end"];
let valueTheme;
document.querySelector(".js-whiteTheme").addEventListener("click",()=>{
    valueTheme=2;
    switchChange(valueTheme);

});

document.querySelector(".js-ColoredTheme").addEventListener("click",()=>{
    valueTheme=3;
    switchChange(valueTheme);

});

document.querySelector(".js-defaultTheme").addEventListener("click",()=>{
    valueTheme=1;
    switchChange(valueTheme);

});


knobSwitch.addEventListener("click", (positionKnob) => {
    const third = knobSwitch.clientWidth / 3;
    console.log(third);
    const x = positionKnob.offsetX;

    if (x<third) 
        {
            switchChange(1)

        }
    else if (x<third*2) {
            switchChange(2);
        }
    else{
            switchChange(3);
    } 
        
});



function switchChange(n) {
    const root = document.documentElement;
    for (const [name, value] of Object.entries(themes[n])) {
        root.style.setProperty(name, value);
    }
    knobSwitch.style.justifyContent = knobPositions[n - 1];
}
