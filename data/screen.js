import { addToScreen } from "../script/screen.js";
let keyHtml="";
let firstValue="";
let secondValue="";
let valueOfOperation=["+","-","/","X"];
document.querySelectorAll('.btn-calc').forEach((button)=>{
button.addEventListener("click",()=>{
    
    const buttonValue=button.textContent.trim();
    if(buttonValue==="="){
        if(keyHtml===""){
            console.log("Bro acha masiara utaanzaje na = sasa");
        }else{
            if(keyHtml.includes('+')){
                const plusPart=keyHtml.split('+');
                for(let i=0;i<plusPart.length;i++){
                    if(valueOfOperation.includes(plusPart[i])){

                    }
                    console.log(plusPart);
                }
                
            }
            else if(keyHtml.includes('-')){
                const plusPart=keyHtml.split('-');
                console.log(plusPart);
            }
            else if(keyHtml.includes('X')){
                const plusPart=keyHtml.split('X');
                console.log(plusPart);
            }
            else if(keyHtml.includes('÷')){
                const plusPart=keyHtml.split('÷');
                console.log(plusPart);
            }
            
            
        }

    }else{
        if(valueOfOperation.includes(buttonValue)){
            if(buttonValue==="/"){
                keyHtml+="÷";
                 addToScreen(keyHtml);
            }
            else if(buttonValue==="+"){
                keyHtml+=buttonValue;
                addToScreen(keyHtml);
            }
            else if(buttonValue==="X"){
                keyHtml+=buttonValue;
                addToScreen(keyHtml);
            }
            else if(buttonValue==="-"){
                keyHtml+=buttonValue;
                addToScreen(keyHtml);
            }
        }
        else{
              keyHtml+=buttonValue;
              addToScreen(keyHtml);
        }
        

    }
    
  });

});
