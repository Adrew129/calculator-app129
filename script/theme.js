document.querySelector(".js-whiteTheme").addEventListener("click",()=>{
    document.body.classList.remove("themes-1","them-3");
    document.body.classList.add("theme-2");

    const them=document.querySelector(".title-div-them1");
    them.classList.replace("title-div-them1","title-div-them2");
    

    const modeThem=document.querySelector(".title-theme1");
    modeThem.classList.replace("title-theme1","title-theme2");

    const switchKnob=document.querySelector(".switch");
    switchKnob.style.backgroundColor="#D6D3D3"
    switchKnob.style.justifyContent="center"
    document.querySelector(".numbers").style.color="black";
    document.querySelector(".screen-calculator").style.backgroundColor="#FFFFFF";
    document.querySelector(".number-calculator").style.backgroundColor="#D6D3D3";
    document.querySelector(".knob").style.backgroundColor="#ED914B";

    const numberOperatBtn= document.querySelectorAll(".number-calculator > div:nth-child(-n+15) button");
    numberOperatBtn.forEach((button)=>{
        button.style.backgroundColor="#E5E4E2";
    });
    const deletReset = document.querySelectorAll(
        ".number-calculator > div:nth-child(n+16):nth-child(-n+17) button"
    );

    deletReset.forEach((button) => {
        button.style.backgroundColor = "#80B4BB";
    });

    deletReset.forEach((button) => {
        button.style.boxShadow = "0 3px 0 #288e9c";
    });

    const equalButton = document.querySelector(
        ".number-calculator > div:nth-child(18) button"
    );

    equalButton.style.backgroundColor = "#ED914B";
    equalButton.style.boxShadow = "0 3px 0 #fc8e3a";


});